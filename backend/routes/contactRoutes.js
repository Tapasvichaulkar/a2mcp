
import express from "express";
import { createContact } from "../controllers/contactController.js";

const router = express.Router();

// POST - Create contact submission
router.post("/", createContact);

export default router;
