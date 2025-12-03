//components/Navbar.jsx

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="p-4 border-b flex gap-6 text-lg">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/meals">Meals</Link>
      <Link href="/meals/add">Add Meal</Link>
    </nav>
  );
}
