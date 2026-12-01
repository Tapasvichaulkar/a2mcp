
import express from "express";

import { protectAdmin } from "../middleware/authMiddleware.js";

import {
  getDemoRequests,
  getContacts,
  getDiscoveryCalls,
  getAdminStats,
  updateRequestStatus,
} from "../controllers/adminController.js";

const router = express.Router();

// Protect all admin routes
router.use(protectAdmin);

// Dashboard statistics
router.get("/stats", getAdminStats);

// Demo requests
router.get("/requests", getDemoRequests);

// Update demo request status
router.patch("/requests/:id", updateRequestStatus);

// Contact submissions
router.get("/contacts", getContacts);

// Discovery calls
router.get("/discovery-calls", getDiscoveryCalls);

export default router;
