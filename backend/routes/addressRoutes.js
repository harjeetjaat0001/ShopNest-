
import express from "express";

import {
  addAddress,
  getMyAddresses,
  updateAddress,
  deleteAddress,
} from "../controllers/addressController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Save new address
router.post("/", authMiddleware, addAddress);

// Get logged-in user's addresses
router.get("/", authMiddleware, getMyAddresses);

// Update address
router.put("/:id", authMiddleware, updateAddress);

// Delete address
router.delete("/:id", authMiddleware, deleteAddress);

export default router;
