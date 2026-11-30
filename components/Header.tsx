import Link from "next/link";

export default function Header({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between border-b pb-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      <nav className="flex gap-4 text-sm">
        <Link href="/" className="hover:underline">
          Tasks
        </Link>
        <Link href="/about" className="hover:underline">
          About
        </Link>
      </nav>
    </header>
  );
}
