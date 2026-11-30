import { getAllTodos } from "@/lib/api";
import TodoBoard from "@/components/TodoBoard";

export default async function TodoList() {
  const todos = await getAllTodos();

  return <TodoBoard initialTodos={todos} />;
}
