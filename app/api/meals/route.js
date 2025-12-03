// app/api/meals/route.js

import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await connectToDatabase();
    const meals = await db.collection("meals").find().toArray();
    return new Response(JSON.stringify(meals), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to fetch meals" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(req) {
  try {
    const { title, category, image, creator, summary } = await req.json();
    const db = await connectToDatabase();

    await db.collection("meals").insertOne({
      title,
      category,
      image,
      creator,
      summary,
    });

    return new Response(JSON.stringify({ message: "Meal added!" }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to add meal" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
