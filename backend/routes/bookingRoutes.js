
import express from "express";
import { createBooking } from "../controllers/bookingController.js";

const router = express.Router();

// POST - Create new booking
router.post("/", createBooking);

export default router;
