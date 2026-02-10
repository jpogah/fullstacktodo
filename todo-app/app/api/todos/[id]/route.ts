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

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const todoId = parseInt(id, 10);
    if (isNaN(todoId)) {
      return NextResponse.json({ error: "Invalid todo ID" }, { status: 400 });
    }

    const db = getDb();
    const existing = db.prepare("SELECT * FROM todos WHERE id = ?").get(todoId) as
      | TodoRow
      | undefined;

    if (!existing) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    const body = await request.json();
    const { title, completed } = body;

    if (title !== undefined && (typeof title !== "string" || title.trim().length === 0)) {
      return NextResponse.json(
        { error: "Title must be a non-empty string" },
        { status: 400 }
      );
    }

    if (completed !== undefined && typeof completed !== "boolean") {
      return NextResponse.json(
        { error: "Completed must be a boolean" },
        { status: 400 }
      );
    }

    const newTitle = title !== undefined ? title.trim() : existing.title;
    const newCompleted = completed !== undefined ? (completed ? 1 : 0) : existing.completed;

    db.prepare("UPDATE todos SET title = ?, completed = ? WHERE id = ?").run(
      newTitle,
      newCompleted,
      todoId
    );

    const updated = db.prepare("SELECT * FROM todos WHERE id = ?").get(todoId) as TodoRow;
    return NextResponse.json(formatTodo(updated));
  } catch (error) {
    console.error("PUT /api/todos/[id] error:", error);
    return NextResponse.json({ error: "Failed to update todo" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const todoId = parseInt(id, 10);
    if (isNaN(todoId)) {
      return NextResponse.json({ error: "Invalid todo ID" }, { status: 400 });
    }

    const db = getDb();
    const existing = db.prepare("SELECT * FROM todos WHERE id = ?").get(todoId) as
      | TodoRow
      | undefined;

    if (!existing) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    db.prepare("DELETE FROM todos WHERE id = ?").run(todoId);
    return NextResponse.json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.error("DELETE /api/todos/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete todo" }, { status: 500 });
  }
}
