"use client";

import Editor from "@monaco-editor/react";
import { useEffect, useMemo, useState } from "react";
import { courses, type CourseTopic } from "@/lib/courses";
import { defaultLanguage, languageConfigs, type SupportedLanguage } from "@/lib/languages";

type RunState = {
  output: string;
  isError: boolean;
};

type SavedSnippet = {
  _id: string;
  language: SupportedLanguage;
  code: string;
  output: string;
  status: "success" | "error";
  createdAt: string | null;
};

type CompilerProps = {
  initialLanguage?: SupportedLanguage;
};

const languageOrder = Object.keys(languageConfigs) as SupportedLanguage[];

const languageBrand: Record<SupportedLanguage, { src?: string; fallback: string }> = {
  javascript: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", fallback: "JS" },
  typescript: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", fallback: "TS" },
  python: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", fallback: "PY" },
  java: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", fallback: "JV" },
  sql: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", fallback: "DB" },
  r: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg", fallback: "R" },
  html: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", fallback: "HT" },
  css: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", fallback: "CS" },
  c: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg", fallback: "C" },
  cpp: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", fallback: "C++" },
  csharp: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg", fallback: "C#" },
  go: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg", fallback: "GO" },
  kotlin: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg", fallback: "KT" },
  swift: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg", fallback: "SW" },
  dsa: { fallback: "DS" },
  numpy: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", fallback: "NP" },
  pandas: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", fallback: "PD" },
  rust: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-plain.svg", fallback: "RS" }
};

const getFallbackTopic = (language: SupportedLanguage): CourseTopic => ({
  id: `${language}-starter`,
  title: `${languageConfigs[language].label} Starter`,
  language,
  starterCode: languageConfigs[language].starterCode,
  answer: {
    summary: `Starter template for ${languageConfigs[language].label}.`,
    example: "Edit code and click Run.",
    syntax: languageConfigs[language].starterCode
  }
});

export function Compiler({ initialLanguage = defaultLanguage }: CompilerProps) {
  const [language, setLanguage] = useState<SupportedLanguage>(initialLanguage);
  const [selectedTopicId, setSelectedTopicId] = useState<string>("");
  const [codeByLanguage, setCodeByLanguage] = useState<Record<SupportedLanguage, string>>(() => {
    return languageOrder.reduce((acc, lang) => {
      acc[lang] = languageConfigs[lang].starterCode;
      return acc;
    }, {} as Record<SupportedLanguage, string>);
  });
  const [isRunning, setIsRunning] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [persistenceMode, setPersistenceMode] = useState<"mongodb" | "memory">("memory");
  const [history, setHistory] = useState<SavedSnippet[]>([]);
  const [executionNotice, setExecutionNotice] = useState<string>("");
  const [runState, setRunState] = useState<RunState>({
    output: "Output will appear here...",
    isError: false
  });

  const activeConfig = useMemo(() => languageConfigs[language], [language]);
  const activeCode = codeByLanguage[language];
  const languageTopics = useMemo(() => {
    const fromCourse = courses.find((course) => course.id === language)?.topics;
    if (fromCourse && fromCourse.length > 0) {
      return fromCourse;
    }
    return [getFallbackTopic(language)];
  }, [language]);
  const selectedTopic = useMemo(
    () => languageTopics.find((topic) => topic.id === selectedTopicId) ?? languageTopics[0],
    [languageTopics, selectedTopicId]
  );

  useEffect(() => {
    if (!selectedTopic && languageTopics[0]) {
      setSelectedTopicId(languageTopics[0].id);
    }
  }, [languageTopics, selectedTopic]);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await fetch("/api/snippets", { cache: "no-store" });
        const result = (await response.json()) as {
          snippets?: SavedSnippet[];
          persistence?: "mongodb" | "memory";
          error?: string;
        };

        if (!response.ok) {
          setDbError(result.error ?? "Unable to load history");
          return;
        }

        setHistory(result.snippets ?? []);
        setPersistenceMode(result.persistence ?? "memory");
      } catch {
        setDbError("Unable to connect to snippets API");
      } finally {
        setIsHistoryLoading(false);
      }
    };

    loadHistory();
  }, []);

  const onChangeCode = (nextCode?: string) => {
    setCodeByLanguage((prev) => ({
      ...prev,
      [language]: nextCode ?? ""
    }));
  };

  const loadTopic = (topic: CourseTopic) => {
    setSelectedTopicId(topic.id);
    setCodeByLanguage((prev) => ({
      ...prev,
      [topic.language]: topic.starterCode
    }));
    setRunState({ output: `${topic.answer.summary}\n\nExample: ${topic.answer.example}\n\nSyntax:\n${topic.answer.syntax}`, isError: false });
    setExecutionNotice("Topic loaded.");
  };

  const persistSnippet = async (
    snippetLanguage: SupportedLanguage,
    snippetCode: string,
    output: string,
    status: "success" | "error"
  ) => {
    const response = await fetch("/api/snippets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        language: snippetLanguage,
        code: snippetCode,
        output,
        status
      })
    });

    const result = (await response.json()) as {
      snippet?: SavedSnippet;
      persistence?: "mongodb" | "memory";
      error?: string;
    };

    if (!response.ok) {
      throw new Error(result.error ?? "Unable to save snippet");
    }

    setPersistenceMode(result.persistence ?? "memory");

    if (result.snippet) {
      setHistory((prev) => [result.snippet!, ...prev].slice(0, 20));
    }
  };

  const executeCode = async (
    targetLanguage: SupportedLanguage = language,
    targetCode: string = codeByLanguage[targetLanguage]
  ) => {
    if (!targetCode?.trim()) {
      setRunState({ output: "Code is required", isError: true });
      setExecutionNotice("Execution failed.");
      return;
    }

    setIsRunning(true);
    setRunState({ output: "Running...", isError: false });
    setExecutionNotice("Executing code...");

    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          language: targetLanguage,
          code: targetCode
        })
      });

      const result = (await response.json()) as {
        output?: string;
        error?: string;
      };

      const isError = !response.ok;
      const output = isError ? result.error ?? "Execution failed" : result.output ?? "No output";

      setRunState({ output, isError });
      setExecutionNotice(isError ? "Execution failed." : "Code execution successfully completed.");

      try {
        await persistSnippet(targetLanguage, targetCode, output, isError ? "error" : "success");
        setDbError(null);
      } catch (saveError) {
        setDbError(saveError instanceof Error ? saveError.message : "Failed to save run");
      }
    } catch (error) {
      setRunState({
        output: error instanceof Error ? error.message : "Unexpected error",
        isError: true
      });
      setExecutionNotice("Execution failed.");
    } finally {
      setIsRunning(false);
    }
  };

  const clearOutput = () => {
    setRunState({ output: "Output cleared", isError: false });
    setExecutionNotice("");
  };

  const loadSnippet = (snippet: SavedSnippet) => {
    setLanguage(snippet.language);
    setCodeByLanguage((prev) => ({
      ...prev,
      [snippet.language]: snippet.code
    }));
    setRunState({ output: snippet.output, isError: snippet.status === "error" });
    setExecutionNotice(snippet.status === "success" ? "Code execution successfully completed." : "Execution failed.");
  };

  const deleteSnippet = async (id: string) => {
    try {
      const response = await fetch(`/api/snippets/${id}`, { method: "DELETE" });
      if (!response.ok) {
        throw new Error("Delete failed");
      }
      setHistory((prev) => prev.filter((snippet) => snippet._id !== id));
    } catch {
      setDbError("Unable to delete snippet");
    }
  };

  const onLanguageClick = async (id: SupportedLanguage) => {
    setLanguage(id);
    const firstTopic = courses.find((course) => course.id === id)?.topics?.[0] ?? getFallbackTopic(id);
    loadTopic(firstTopic);
  };

  return (
    <section className="compiler-shell">
      <aside className="icon-sidebar">
        {languageOrder.map((id) => {
          const config = languageConfigs[id];
          const isActive = language === id;
          const brand = languageBrand[id];

          return (
            <button
              key={id}
              type="button"
              className={`icon-btn ${isActive ? "icon-btn-active" : ""}`}
              onClick={() => void onLanguageClick(id)}
              title={config.label}
              aria-label={config.label}
              disabled={isRunning}
            >
              {brand.src ? (
                <img
                  src={brand.src}
                  alt={config.label}
                  className="lang-logo"
                  onError={(event) => {
                    const target = event.currentTarget;
                    target.style.display = "none";
                    const next = target.nextElementSibling as HTMLElement | null;
                    if (next) next.style.display = "inline-flex";
                  }}
                />
              ) : null}
              <span className="lang-fallback" style={{ display: brand.src ? "none" : "inline-flex" }}>
                {brand.fallback}
              </span>
            </button>
          );
        })}
      </aside>

      <div className="workspace">
        <div className="workspace-topbar">
          <div className="file-pill">{activeConfig.fileName}</div>
          <div className="topbar-actions">
            <button type="button" className="run-btn" onClick={() => void executeCode()} disabled={isRunning}>
              {isRunning ? "Running..." : "Run"}
            </button>
            <button type="button" className="ghost-btn" onClick={clearOutput}>
              Clear
            </button>
          </div>
        </div>

        <div className="workspace-content">
          <div className="editor-section">
            <div className="topic-bar">
              <label htmlFor="topic">Topic</label>
              <select
                id="topic"
                value={selectedTopic?.id ?? ""}
                onChange={(event) => {
                  const topic = languageTopics.find((item) => item.id === event.target.value);
                  if (topic) {
                    loadTopic(topic);
                  }
                }}
              >
                {languageTopics.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="ghost-btn"
                onClick={() => {
                  if (selectedTopic) {
                    loadTopic(selectedTopic);
                  }
                }}
              >
                Load Topic
              </button>
            </div>

            <div className="topic-answer-inline">
              {selectedTopic ? (
                <>
                  <p>
                    <strong>Concept:</strong> {selectedTopic.answer.summary}
                  </p>
                  <p>
                    <strong>Example:</strong> {selectedTopic.answer.example}
                  </p>
                  <p>
                    <strong>Syntax:</strong>
                  </p>
                  <pre>{selectedTopic.answer.syntax}</pre>
                </>
              ) : (
                "Topic answer will appear here."
              )}
            </div>

            <Editor
              height="470px"
              theme="vs-dark"
              language={activeConfig.monacoLanguage}
              value={activeCode}
              onChange={onChangeCode}
              options={{
                fontSize: 15,
                minimap: { enabled: false },
                automaticLayout: true,
                scrollBeyondLastLine: false
              }}
            />
          </div>

          <aside className="output-section">
            <h3>Output</h3>
            {executionNotice ? (
              <p className={`execution-status ${runState.isError ? "execution-status-error" : "execution-status-success"}`}>
                {executionNotice}
              </p>
            ) : null}
            <div className={`output-box ${runState.isError ? "output-err" : "output-ok"}`}>{runState.output}</div>`n            {dbError ? <p className="db-error">{dbError}</p> : null}

            <h3 className="history-title">Recent Runs</h3>
            <div className="history-list">
              {isHistoryLoading ? <p className="hint">Loading history...</p> : null}
              {!isHistoryLoading && history.length === 0 ? <p className="hint">No runs saved yet.</p> : null}
              {history.map((snippet) => (
                <article key={snippet._id} className="history-item">
                  <button type="button" className="history-load" onClick={() => loadSnippet(snippet)}>
                    <span>
                      {languageConfigs[snippet.language].shortLabel} | {snippet.status}
                    </span>
                    <span>{snippet.createdAt ? new Date(snippet.createdAt).toLocaleString() : "Unknown time"}</span>
                  </button>
                  <button
                    type="button"
                    className="history-delete"
                    onClick={() => void deleteSnippet(snippet._id)}
                    aria-label="Delete snippet"
                  >
                    Delete
                  </button>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}





