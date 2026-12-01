
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGODB_URI);

let db;

export async function connectDB() {
  try {
    await client.connect();

    db = client.db("valopt_a2mcp");

    await db.command({ ping: 1 });

    console.log("MongoDB Connected Successfully!");

    return db;
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    throw error;
  }
}

export function getDB() {
  if (!db) {
    throw new Error("Database is not connected");
  }

  return db;
}
