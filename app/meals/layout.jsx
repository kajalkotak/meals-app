//app/meals/layout.jsx

import Link from "next/link";

export default function MealsLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* sidebar */}

      <aside className="w-60 bg-white shadow-md p-6">
        <h2 className="text-xl font-bold mb-6">Meals Menu</h2>
        <ul className="space-y-3">
          <li>
            <Link href="/meals" className="text-blue-600 hover:underline">
              All meals
            </Link>
          </li>

          <li>
            <Link href="/meals/add" className="text-blue-600 hover:underline">
              Add Meal
            </Link>
          </li>
        </ul>
      </aside>

      {/* main content */}

      <section className="flex-1 p-8">{children}</section>
    </div>
  );
}
