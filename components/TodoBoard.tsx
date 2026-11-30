"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTodo, updateTodo, type Todo } from "@/lib/api";
import AddTaskForm from "@/components/AddTaskForm";
import { Button } from "@/components/ui/button";
import TodoItem from "@/components/TodoItem";

export default function TodoBoard({ todos }: { todos: Todo[] }) {
  const queryClient = useQueryClient();

  const toggleTask = useMutation({
    mutationFn: (todo: Todo) => updateTodo(todo.id, !todo.done),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const deleteTask = useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const clearDone = useMutation({
    mutationFn: (doneTodos: Todo[]) => Promise.all(doneTodos.map((todo) => deleteTodo(todo.id))),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  function handleToggle(todo: Todo) {
    toggleTask.mutate(todo);
  }

  function handleDelete(id: string) {
    deleteTask.mutate(id);
  }

  const tasksLeft = todos.filter((t) => !t.done).length;
  const doneTodos = todos.filter((t) => t.done);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{tasksLeft} tasks left</p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            disabled={doneTodos.length === 0 || clearDone.isPending}
            onClick={() => clearDone.mutate(doneTodos)}
          >
            Clear done
          </Button>
          <AddTaskForm />
        </div>
      </div>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
        ))}
      </ul>
    </section>
  );
}
