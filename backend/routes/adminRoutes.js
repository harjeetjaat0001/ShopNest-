
import express from "express";

import {
  getAdminStats,
  getRecentOrders,
  getAllUsers,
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

// Get All Registered Customers
router.get(
  "/users",
  authMiddleware,
  adminMiddleware,
  getAllUsers
);

export default router;
