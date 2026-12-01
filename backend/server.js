import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import discoveryCallRoutes from "./routes/discoveryCallRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
    ],
  })
);

app.use(express.json());

// Database connection
await connectDB();

// API routes
app.use("/api/book-demo", bookingRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/discovery-calls", discoveryCallRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Valopt Backend is running",
    status: "online",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
