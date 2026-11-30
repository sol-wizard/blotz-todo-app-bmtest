"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { Todo } from "@/lib/api";

type TodoItemProps = {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center gap-3 rounded-lg border p-3">
      <Checkbox checked={todo.done} onCheckedChange={() => onToggle(todo)} />
      <div className="flex-1">
        <p className={todo.done ? "text-gray-400 line-through" : ""}>{todo.title}</p>
        {todo.dueDate && <p className="text-xs text-gray-500">Due {todo.dueDate}</p>}
      </div>
      <Button variant="ghost" size="sm" onClick={() => onDelete(todo.id)}>
        Delete
      </Button>
    </li>
  );
}
