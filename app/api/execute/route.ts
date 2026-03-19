import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import ts from "typescript";
import { type SupportedLanguage } from "@/lib/languages";

type ExecuteRequestBody = {
  language?: SupportedLanguage;
  code?: string;
};

type RunResult = {
  output: string;
  isError: boolean;
};

type Judge0Response = {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  message: string | null;
  status?: { id: number; description: string };
};

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const supportedLanguages = new Set<SupportedLanguage>([
  "javascript",
  "typescript",
  "python",
  "java",
  "sql",
  "r",
  "html",
  "css",
  "c",
  "cpp",
  "csharp",
  "go",
  "kotlin",
  "swift",
  "dsa",
  "numpy",
  "pandas",
  "rust"
]);

const judge0Map: Record<Exclude<SupportedLanguage, "html" | "css">, number> = {
  javascript: 102,
  typescript: 101,
  python: 109,
  java: 91,
  sql: 82,
  r: 99,
  c: 103,
  cpp: 105,
  csharp: 51,
  go: 107,
  kotlin: 111,
  swift: 83,
  dsa: 109,
  numpy: 109,
  pandas: 109,
  rust: 108
};

function runCommand(command: string, args: string[], cwd: string, timeoutMs = 7000): Promise<RunResult> {
  return new Promise((resolve) => {
    const child = spawn(command, args, { cwd });
    let stdout = "";
    let stderr = "";
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);

    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });

    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });

    child.on("error", (err) => {
      clearTimeout(timer);
      const code = (err as NodeJS.ErrnoException).code;
      if (code === "ENOENT") {
        resolve({ output: `Runtime '${command}' is not installed on this server.`, isError: true });
        return;
      }
      resolve({ output: err.message, isError: true });
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      if (timedOut) {
        resolve({ output: "Execution timed out (7s limit).", isError: true });
        return;
      }

      const combinedOutput = [stdout, stderr].filter(Boolean).join("\n").trim();
      if (code === 0) {
        resolve({ output: combinedOutput || "Program executed successfully with no output", isError: false });
      } else {
        resolve({ output: combinedOutput || `Execution failed with exit code ${code}`, isError: true });
      }
    });
  });
}

async function cleanupWorkDir(workDir: string) {
  try {
    await fs.rm(workDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 120 });
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "EBUSY" && code !== "EPERM") {
      throw error;
    }
  }
}

async function executeLocally(language: SupportedLanguage, code: string): Promise<RunResult> {
  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), "compiler-"));

  try {
    if (language === "javascript") {
      const filePath = path.join(workDir, "main.js");
      await fs.writeFile(filePath, code, "utf8");
      return await runCommand("node", [filePath], workDir);
    }

    if (language === "typescript") {
      const transpiled = ts.transpileModule(code, {
        compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS }
      });
      const filePath = path.join(workDir, "main.js");
      await fs.writeFile(filePath, transpiled.outputText, "utf8");
      return await runCommand("node", [filePath], workDir);
    }

    if (language === "python" || language === "dsa") {
      const filePath = path.join(workDir, "main.py");
      await fs.writeFile(filePath, code, "utf8");
      return await runCommand("python", [filePath], workDir);
    }

    return { output: "Local runtime unavailable for this language", isError: true };
  } finally {
    await cleanupWorkDir(workDir);
  }
}

async function executeWithJudge0(language: Exclude<SupportedLanguage, "html" | "css">, code: string): Promise<RunResult> {
  const languageId = judge0Map[language];
  const response = await fetch("https://ce.judge0.com/submissions/?base64_encoded=false&wait=true", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language_id: languageId,
      source_code: code,
      stdin: ""
    }),
    cache: "no-store"
  });

  const raw = await response.text();
  let result: Judge0Response | null = null;

  try {
    result = JSON.parse(raw) as Judge0Response;
  } catch {
    return { output: raw || "Remote execution failed", isError: true };
  }

  if (!response.ok) {
    return { output: result.message ?? "Remote execution failed", isError: true };
  }

  const combined = [result.compile_output, result.stderr, result.stdout, result.message]
    .filter(Boolean)
    .join("\n")
    .trim();

  const statusId = result.status?.id ?? 0;
  const isError = statusId !== 3;

  return {
    output: combined || (isError ? "Execution failed" : "Program executed successfully with no output"),
    isError
  };
}

async function executeCode(language: SupportedLanguage, code: string): Promise<RunResult> {
  if (language === "html" || language === "css") {
    return {
      output: "HTML/CSS code saved. Visual output ke liye preview panel use karein.",
      isError: false
    };
  }

  const localPreferred = new Set<SupportedLanguage>(["javascript", "typescript", "python", "dsa"]);

  if (localPreferred.has(language)) {
    const localResult = await executeLocally(language, code);
    if (!localResult.isError || !localResult.output.includes("not installed")) {
      return localResult;
    }
  }

  return executeWithJudge0(language, code);
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as ExecuteRequestBody;

  if (!body.language || !supportedLanguages.has(body.language)) {
    return NextResponse.json({ error: "Unsupported language" }, { status: 400 });
  }

  if (!body.code || !body.code.trim()) {
    return NextResponse.json({ error: "Code is required" }, { status: 400 });
  }

  try {
    const result = await executeCode(body.language, body.code);

    if (result.isError) {
      return NextResponse.json({ error: result.output }, { status: 400 });
    }

    return NextResponse.json({ output: result.output });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to execute code"
      },
      { status: 500 }
    );
  }
}
