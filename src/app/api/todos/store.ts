export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

const todos: Todo[] = [];

export function getTodos(): Todo[] {
  return todos;
}

export function addTodo(title: string): Todo {
  const todo: Todo = {
    id: crypto.randomUUID(),
    title,
    completed: false,
  };
  todos.push(todo);
  return todo;
}

export function updateTodo(id: string, updates: Partial<Pick<Todo, "title" | "completed">>): Todo | null {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return null;
  if (updates.title !== undefined) todo.title = updates.title;
  if (updates.completed !== undefined) todo.completed = updates.completed;
  return todo;
}

export function deleteTodo(id: string): boolean {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
}
