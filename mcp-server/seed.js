
import { connectDB } from "./config/database.js";

async function seedDatabase() {
  try {
    const db = await connectDB();

    // Sample booking
    await db.collection("bookings").updateOne(
      { bookingId: "BK1001" },
      {
        $set: {
          bookingId: "BK1001",
          customerName: "Rahul Sharma",
          email: "rahul@example.com",
          status: "Confirmed",
          bookingDate: "2026-12-15",
          guests: 2,
          createdAt: new Date()
        }
      },
      { upsert: true }
    );

    // Sample knowledge-base article
    await db.collection("knowledge_base").updateOne(
      { slug: "booking-policy" },
      {
        $set: {
          slug: "booking-policy",
          title: "Booking and Cancellation Policy",
          category: "Bookings",
          content:
            "Customers can make bookings through our website. To cancel a booking, contact customer support with your booking ID. Cancellation requests are subject to the applicable booking terms.",
          keywords: ["booking", "cancellation", "refund"],
          active: true,
          updatedAt: new Date()
        }
      },
      { upsert: true }
    );

    console.log("Sample data inserted successfully!");

    console.log(
      "Bookings:",
      await db.collection("bookings").countDocuments()
    );

    console.log(
      "Knowledge articles:",
      await db.collection("knowledge_base").countDocuments()
    );

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
}

seedDatabase();
