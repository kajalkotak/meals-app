//app/meals/add/page.jsx

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddMealPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [creator, setCreator] = useState("");
  const [summary, setSummary] = useState("");

  function isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  async function submitHandler(e) {
    e.preventDefault();

    if (image && !isValidUrl(image)) {
      alert("Please enter a valid image URL");
      return;
    }

    const mealData = { title, category, image, creator, summary };

    try {
      const res = await fetch("/api/meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mealData),
      });

      const data = await res.json();
      console.log("Added:", data);

      setTitle("");
      setCategory("");
      setImage("");
      setCreator("");
      setSummary("");
      router.push("/meals");
    } catch (err) {
      console.error("Failed to add meal:", err);
    }
  }

  return (
    <main className="p-10 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add a New Meal</h1>
      <form onSubmit={submitHandler} className="space-y-4">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <input
          placeholder="Creator"
          value={creator}
          onChange={(e) => setCreator(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <textarea
          placeholder="Summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="border p-2 w-full rounded"
          rows={4}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Meal
        </button>
      </form>
    </main>
  );
}
