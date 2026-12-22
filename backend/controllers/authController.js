
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import sendEmail from "../utils/sendEmail.js";

// Reusable validation helpers
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const isStrongPassword = (password) => {
  return (
    typeof password === "string" &&
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,72}$/.test(password)
  );
};

const isValidName = (name) => {
  return (
    typeof name === "string" &&
    name.trim().length >= 3 &&
    name.trim().length <= 50
  );
};

const getNormalizedEmail = (email) => email.trim().toLowerCase();

// REGISTER
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    if (!isValidName(name)) {
      return res.status(400).json({
        message: "Name must be between 3 and 50 characters",
      });
    }

    const normalizedEmail = getNormalizedEmail(email);

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    if (!isStrongPassword(password)) {
      return res.status(400).json({
        message:
          "Password must be 8-72 characters and contain uppercase, lowercase and a number",
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Register Error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const normalizedEmail = getNormalizedEmail(email);

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Login Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// FORGOT PASSWORD - SEND OTP
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const normalizedEmail = getNormalizedEmail(email);

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(200).json({
        message: "If an account exists, an OTP will be sent.",
      });
    }

    const otp = crypto.randomInt(100000, 1000000).toString();

    const otpHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    user.emailOtpHash = otpHash;
    user.emailOtpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await user.save();

    try {
      await sendEmail(
        normalizedEmail,
        "ShopNest Password Reset OTP",
        `
          <h2>ShopNest Password Reset</h2>
          <p>Your password reset OTP is:</p>
          <h1>${otp}</h1>
          <p>This OTP expires in 10 minutes.</p>
          <p>If you did not request this, ignore this email.</p>
        `
      );
    } catch (emailError) {
      user.emailOtpHash = null;
      user.emailOtpExpiresAt = null;
      await user.save();

      throw emailError;
    }

    return res.status(200).json({
      message: "If an account exists, an OTP will be sent.",
    });
  } catch (error) {
    console.log("Forgot Password Error:", error.message);

    return res.status(500).json({
      message: "Unable to process request",
    });
  }
};

// VERIFY RESET OTP
export const verifyResetOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (
      typeof email !== "string" ||
      typeof otp !== "string" && typeof otp !== "number" ||
      !email.trim() ||
      !/^\d{6}$/.test(String(otp))
    ) {
      return res.status(400).json({
        message: "Valid email and 6-digit OTP are required",
      });
    }

    const normalizedEmail = getNormalizedEmail(email);

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+emailOtpHash +emailOtpExpiresAt");

    if (!user || !user.emailOtpHash || !user.emailOtpExpiresAt) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    if (user.emailOtpExpiresAt.getTime() < Date.now()) {
      user.emailOtpHash = null;
      user.emailOtpExpiresAt = null;
      await user.save();

      return res.status(400).json({
        message: "OTP has expired",
      });
    }

    const submittedHash = crypto
      .createHash("sha256")
      .update(String(otp))
      .digest("hex");

    if (submittedHash !== user.emailOtpHash) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    return res.status(200).json({
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.log("OTP Verification Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// RESET PASSWORD
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (
      typeof email !== "string" ||
      typeof newPassword !== "string" ||
      typeof otp !== "string" && typeof otp !== "number" ||
      !email.trim() ||
      !newPassword
    ) {
      return res.status(400).json({
        message: "Email, OTP and new password are required",
      });
    }

    const normalizedEmail = getNormalizedEmail(email);

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    if (!isStrongPassword(newPassword)) {
      return res.status(400).json({
        message:
          "Password must be 8-72 characters and contain uppercase, lowercase and a number",
      });
    }

    if (!/^\d{6}$/.test(String(otp))) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+emailOtpHash +emailOtpExpiresAt +password");

    if (!user || !user.emailOtpHash || !user.emailOtpExpiresAt) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    if (user.emailOtpExpiresAt.getTime() < Date.now()) {
      user.emailOtpHash = null;
      user.emailOtpExpiresAt = null;
      await user.save();

      return res.status(400).json({
        message: "OTP has expired",
      });
    }

    const submittedHash = crypto
      .createHash("sha256")
      .update(String(otp))
      .digest("hex");

    if (submittedHash !== user.emailOtpHash) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.emailOtpHash = null;
    user.emailOtpExpiresAt = null;

    await user.save();

    return res.status(200).json({
      message: "Password reset successfully. Please login.",
    });
  } catch (error) {
    console.log("Reset Password Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};
