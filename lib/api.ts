export type Todo = {
  id: string;
  title: string;
  done: boolean;
  dueDate?: string;
};

const API_URL = "http://localhost:3001/todos";

export async function getAllTodos(): Promise<Todo[]> {
  const res = await fetch(API_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Could not load the tasks");
  return res.json();
}

export async function addTodo(title: string, dueDate?: string): Promise<Todo> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, done: false, dueDate }),
  });
  if (!res.ok) throw new Error("Could not save the task");
  return res.json();
}

export async function updateTodo(id: string, done: boolean): Promise<Todo> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done }),
  });
  if (!res.ok) throw new Error("Could not update the task");
  return res.json();
}

export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Could not delete the task");
}
