import Header from "@/components/Header";
import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl space-y-6 p-8">
      <Header title="My Tasks" />
      <TodoList />
    </main>
  );
}
