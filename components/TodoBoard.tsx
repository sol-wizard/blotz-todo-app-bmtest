"use client";

import { useState } from "react";
import { deleteTodo, updateTodo, type Todo } from "@/lib/api";
import AddTaskForm from "@/components/AddTaskForm";
import TodoItem from "@/components/TodoItem";

export default function TodoBoard({ initialTodos }: { initialTodos: Todo[] }) {
  const [todos, setTodos] = useState(initialTodos);

  async function handleToggle(todo: Todo) {
    const updated = await updateTodo(todo.id, !todo.done);
    setTodos(todos.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function handleDelete(id: string) {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t.id !== id));
  }

  const tasksLeft = todos.filter((t) => !t.done).length;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{tasksLeft} tasks left</p>
        <AddTaskForm onAdd={(newTodo) => setTodos([...todos, newTodo])} />
      </div>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
        ))}
      </ul>
    </section>
  );
}
