
import { connectDB } from "./config/database.js";

async function testDB() {
  try {
    const db = await connectDB();

    console.log("Database Name:", db.databaseName);

    const collections = await db.listCollections().toArray();

    console.log(
      "Collections:",
      collections.map((item) => item.name)
    );

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

testDB();
