
import express from "express";

import {
  loginUser,
  registerUser,
  verifyEmail,
  resendVerificationOtp,
  forgotPassword,
  verifyResetOtp,
  resetPassword,
} from "../controllers/authController.js";

import authMiddleware, {
  getProfile,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Registration & Email Verification
router.post("/register", registerUser);
router.post("/verify-email", verifyEmail);
router.post("/resend-verification-otp", resendVerificationOtp);

// Login
router.post("/login", loginUser);

// Forgot Password
router.post("/forgot-password", forgotPassword);
router.post("/verify-reset-otp", verifyResetOtp);
router.post("/reset-password", resetPassword);

// User Profile
router.get("/profile", authMiddleware, getProfile);

export default router;
