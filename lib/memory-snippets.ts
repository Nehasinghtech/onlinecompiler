import { randomUUID } from "node:crypto";
import type { SupportedLanguage } from "@/lib/languages";

export type MemorySnippet = {
  _id: string;
  language: SupportedLanguage;
  code: string;
  output: string;
  status: "success" | "error";
  createdAt: string;
  updatedAt: string;
};

const snippets: MemorySnippet[] = [];

export const memorySnippetStore = {
  list() {
    return snippets.slice(0, 20);
  },
  create(input: Omit<MemorySnippet, "_id" | "createdAt" | "updatedAt">) {
    const now = new Date().toISOString();
    const snippet: MemorySnippet = {
      _id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      ...input
    };

    snippets.unshift(snippet);
    if (snippets.length > 20) {
      snippets.length = 20;
    }

    return snippet;
  },
  delete(id: string) {
    const index = snippets.findIndex((item) => item._id === id);
    if (index === -1) {
      return false;
    }

    snippets.splice(index, 1);
    return true;
  }
};
