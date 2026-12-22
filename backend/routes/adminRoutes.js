
import express from "express";
import {
  getAdminStats,
  getRecentOrders,
} from "../controllers/adminController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Admin Dashboard Statistics
router.get(
  "/stats",
  authMiddleware,
  adminMiddleware,
  getAdminStats
);

// Recent 5 Orders
router.get(
  "/recent-orders",
  authMiddleware,
  adminMiddleware,
  getRecentOrders
);

export default router;
