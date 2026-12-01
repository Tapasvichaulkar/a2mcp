
import express from "express";
import {
  createDiscoveryCall,
} from "../controllers/discoveryCallController.js";

const router = express.Router();

// POST - Create discovery call
router.post("/", createDiscoveryCall);

export default router;
