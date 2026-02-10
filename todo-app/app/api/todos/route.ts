import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

interface TodoRow {
  id: number;
  title: string;
  completed: number;
  createdAt: string;
}

function formatTodo(row: TodoRow) {
  return {
    id: row.id,
    title: row.title,
    completed: row.completed === 1,
    createdAt: row.createdAt,
  };
}

export async function GET() {
  try {
    const db = getDb();
    const rows = db.prepare("SELECT * FROM todos ORDER BY id ASC").all() as TodoRow[];
    return NextResponse.json(rows.map(formatTodo));
  } catch (error) {
    console.error("GET /api/todos error:", error);
    return NextResponse.json({ error: "Failed to fetch todos" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title } = body;

    if (typeof title !== "string" || title.trim().length === 0) {
      return NextResponse.json(
        { error: "Title is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    const db = getDb();
    const createdAt = new Date().toISOString();
    const result = db
      .prepare("INSERT INTO todos (title, completed, createdAt) VALUES (?, 0, ?)")
      .run(title.trim(), createdAt);

    const todo = db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .get(result.lastInsertRowid) as TodoRow;

    return NextResponse.json(formatTodo(todo), { status: 201 });
  } catch (error) {
    console.error("POST /api/todos error:", error);
    return NextResponse.json({ error: "Failed to create todo" }, { status: 500 });
  }
}
