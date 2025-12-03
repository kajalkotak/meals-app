import Image from "next/image";
import Link from "next/link";
import MealItem from "./meals/components/MealItem";
import { DUMMY_MEALS } from "./meals/dummy-meals";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">Meals App</h1>
      <p className="mt-4 text-lg">Welcome! Start adding meals.</p>

      <Link
        href="/meals/add"
        className="mt-4 mb-6 inline-block text-blue-600 underline"
      >
        Add a New Meal
      </Link>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_MEALS.map((meal) => (
          <MealItem key={meal.id} meal={meal} />
        ))}
      </ul>
    </main>
  );
}
