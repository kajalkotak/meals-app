// app/meals/[mealid]/MealDetail.jsx
// app/meals/[mealId]/MealDetail.jsx
"use client";

import Image from "next/image";

export default function MealDetail({ meal }) {
  return (
    <main className="p-10">
      <Image src={meal.image} width={500} height={400} alt={meal.title} />
      <h1 className="text-3xl font-bold mt-4">{meal.title}</h1>
      <p className="text-gray-700 mt-2">{meal.description}</p>
    </main>
  );
}
