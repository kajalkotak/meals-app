//app/meals/[mealid]/page.jsx

import { connectToDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import Image from "next/image";
import Link from "next/link";

// Generate static params for SSG
export async function generateStaticParams() {
  const db = await connectToDatabase();
  const meals = await db.collection("meals").find().toArray();

  return meals.map((meal) => ({
    mealid: meal._id.toString(),
  }));
}

export default async function MealDetailPage({ params }) {
  let { mealid } = params; // lowercase matches folder name
  mealid = mealid?.trim(); // remove spaces / invisible chars

  console.log("mealid param:", `"${mealid}"`); // debug

  // Validate ObjectId
  if (!mealid || !ObjectId.isValid(mealid)) {
    return (
      <main className="p-10 text-center text-red-600">
        <h1 className="text-2xl font-bold">Invalid Meal ID!</h1>
        <Link
          href="/meals"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Back to Meals
        </Link>
      </main>
    );
  }

  const db = await connectToDatabase();
  const meal = await db
    .collection("meals")
    .findOne({ _id: new ObjectId(mealid) });

  if (!meal) {
    return (
      <main className="p-10 text-center text-red-600">
        <h1 className="text-2xl font-bold">Meal Not Found!</h1>
        <Link
          href="/meals"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Back to Meals
        </Link>
      </main>
    );
  }

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">{meal.title}</h1>

      {meal.image && meal.image.startsWith("http") ? (
        <div className="mb-6 w-full h-48 relative">
          <Image
            src={meal.image}
            alt={meal.title}
            fill
            className="object-cover rounded shadow"
          />
        </div>
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded mb-6">
          <span className="text-gray-500">No Image</span>
        </div>
      )}

      <p className="mb-2">
        <span className="font-semibold">Category:</span> {meal.category}
      </p>
      <p className="mb-2">
        <span className="font-semibold">Creator:</span> {meal.creator}
      </p>
      <p className="mt-4 mb-6">{meal.summary}</p>

      <Link
        href="/meals"
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Back to Meals
      </Link>
    </main>
  );
}
