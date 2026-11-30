"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllTodos } from "@/lib/api";
import TodoBoard from "@/components/TodoBoard";

export default function TodoList() {
  const { data, isLoading, isError } = useQuery({ queryKey: ["tasks"], queryFn: getAllTodos });

  if (isLoading) return <p className="text-gray-500">Loading tasks...</p>;
  if (isError) return <p className="text-red-600">Could not load the tasks. Is json-server running?</p>;
  if (!data) return null;

  return <TodoBoard todos={data} />;
}
