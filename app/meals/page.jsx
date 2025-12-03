//app/meals/page.jsx

import { connectToDatabase } from "@/lib/mongodb";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

export const metadata = {
  title: "All Meals | NFIT Wellness Center",
  description: "Check out all healthy meals curated by NFIT Wellness Center",
};

function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export default async function MealsPage() {
  const db = await connectToDatabase();
  const meals = await db.collection("meals").find().toArray();

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">All Meals</h1>
      <Link
        href="/meals/add"
        className="inline-block mb-6 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Add New Meal
      </Link>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {meals.map((meal) => (
          <li
            key={meal._id.toString()}
            className="border rounded overflow-hidden shadow hover:shadow-lg transition"
          >
            {meal.image && isValidUrl(meal.image) ? (
              <div className="w-full h-48 relative">
                <Image
                  src={meal.image}
                  alt={meal.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">No Image</span>
              </div>
            )}
            <div className="p-4">
              <h2 className="font-semibold text-xl mb-2">{meal.title}</h2>
              <p className="text-gray-700 mb-2">{meal.summary}</p>
              <p className="text-sm text-gray-500 mb-4">
                Category: {meal.category}
              </p>
              <Link
                href={`/meals/${meal._id.toString()}`}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                View Details
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
