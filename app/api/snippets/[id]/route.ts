import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Snippet } from "@/lib/models/snippet";
import { memorySnippetStore } from "@/lib/memory-snippets";

type RouteContext = {
  params: {
    id: string;
  };
};

export async function DELETE(_: Request, context: RouteContext) {
  try {
    await connectToDatabase();

    const deletedSnippet = await Snippet.findByIdAndDelete(context.params.id);

    if (!deletedSnippet) {
      return NextResponse.json({ error: "Snippet not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, persistence: "mongodb" });
  } catch {
    const deleted = memorySnippetStore.delete(context.params.id);

    if (!deleted) {
      return NextResponse.json({ error: "Snippet not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, persistence: "memory" });
  }
}
