
import express from "express";
import { createOrder } from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Create new order
router.post("/", authMiddleware, createOrder);

export default router;
