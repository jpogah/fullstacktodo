import { NextResponse } from "next/server";
import { getTodos, addTodo } from "./store";

export function GET() {
  return NextResponse.json(getTodos());
}

export async function POST(request: Request) {
  const body = await request.json();
  const title = body.title?.trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }
  const todo = addTodo(title);
  return NextResponse.json(todo, { status: 201 });
}
