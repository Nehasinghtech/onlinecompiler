import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Snippet } from "@/lib/models/snippet";
import { memorySnippetStore } from "@/lib/memory-snippets";
import { languageConfigs, type SupportedLanguage } from "@/lib/languages";

type CreateSnippetBody = {
  language?: SupportedLanguage;
  code?: string;
  output?: string;
  status?: "success" | "error";
};

const toSerializableSnippet = (snippet: {
  _id: { toString: () => string };
  language: string;
  code: string;
  output: string;
  status: "success" | "error";
  createdAt?: Date;
  updatedAt?: Date;
}) => ({
  _id: snippet._id.toString(),
  language: snippet.language,
  code: snippet.code,
  output: snippet.output,
  status: snippet.status,
  createdAt: snippet.createdAt?.toISOString() ?? null,
  updatedAt: snippet.updatedAt?.toISOString() ?? null
});

export async function GET() {
  try {
    await connectToDatabase();

    const snippets = await Snippet.find({})
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return NextResponse.json({ snippets: snippets.map(toSerializableSnippet), persistence: "mongodb" });
  } catch {
    return NextResponse.json({ snippets: memorySnippetStore.list(), persistence: "memory" });
  }
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as CreateSnippetBody;

  if (!body.language || !(body.language in languageConfigs)) {
    return NextResponse.json({ error: "Unsupported language" }, { status: 400 });
  }

  if (!body.code?.trim()) {
    return NextResponse.json({ error: "Code is required" }, { status: 400 });
  }

  if (!body.output) {
    return NextResponse.json({ error: "Output is required" }, { status: 400 });
  }

  if (!body.status || !["success", "error"].includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  try {
    await connectToDatabase();

    const snippet = await Snippet.create({
      language: body.language,
      code: body.code,
      output: body.output,
      status: body.status
    });

    return NextResponse.json({ snippet: toSerializableSnippet(snippet), persistence: "mongodb" }, { status: 201 });
  } catch {
    const snippet = memorySnippetStore.create({
      language: body.language,
      code: body.code,
      output: body.output,
      status: body.status
    });

    return NextResponse.json({ snippet, persistence: "memory" }, { status: 201 });
  }
}
