
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import sendEmail from "../utils/sendEmail.js";

// ===============================
// REUSABLE VALIDATION HELPERS
// ===============================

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

const generateOtp = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

const hashOtp = (otp) => {
  return crypto
    .createHash("sha256")
    .update(String(otp))
    .digest("hex");
};

// ===============================
// REGISTER USER
// ===============================

export const registerUser = async (req, res) => {
  let createdUser = null;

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
      if (existingUser.isVerified) {
        return res.status(409).json({
          message: "Email already registered. Please login.",
        });
      }

      return res.status(409).json({
        message:
          "An unverified account already exists. Please resend verification OTP.",
        code: "EMAIL_NOT_VERIFIED",
        email: normalizedEmail,
      });
    }

    const otp = generateOtp();
    const otpHash = hashOtp(otp);

    const hashedPassword = await bcrypt.hash(password, 10);

    createdUser = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      isVerified: false,
      verificationOtpHash: otpHash,
      verificationOtpExpiresAt: new Date(
        Date.now() + 10 * 60 * 1000
      ),
    });

    try {
      await sendEmail(
        normalizedEmail,
        "ShopNest Email Verification OTP",
        `
          <div style="font-family:Arial,sans-serif;padding:20px;">
            <h2>Welcome to ShopNest!</h2>

            <p>Thank you for creating your account.</p>

            <p>Your email verification OTP is:</p>

            <h1 style="color:#f97316;letter-spacing:5px;">
              ${otp}
            </h1>

            <p>This OTP expires in 10 minutes.</p>

            <p>Please do not share this OTP with anyone.</p>
          </div>
        `
      );
    } catch (emailError) {
      console.log(
        "Verification Email Error:",
        emailError.message
      );

      // Remove incomplete account if email could not be sent.
      await User.deleteOne({
        _id: createdUser._id,
      });

      return res.status(503).json({
        message:
          "Unable to send verification email. Please try registering again.",
      });
    }

    return res.status(201).json({
      message:
        "Registration successful. Please verify your email using the OTP sent to your inbox.",
      email: normalizedEmail,
      requiresVerification: true,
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

// ===============================
// VERIFY EMAIL OTP
// ===============================

export const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (
      typeof email !== "string" ||
      (typeof otp !== "string" && typeof otp !== "number") ||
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
    }).select(
      "+verificationOtpHash +verificationOtpExpiresAt"
    );

    if (!user) {
      return res.status(404).json({
        message: "Account not found. Please register again.",
      });
    }

    if (user.isVerified) {
      return res.status(200).json({
        message: "Email is already verified. Please login.",
      });
    }

    if (
      !user.verificationOtpHash ||
      !user.verificationOtpExpiresAt
    ) {
      return res.status(400).json({
        message: "Invalid or expired OTP. Please request a new OTP.",
      });
    }

    if (
      user.verificationOtpExpiresAt.getTime() < Date.now()
    ) {
      user.verificationOtpHash = null;
      user.verificationOtpExpiresAt = null;

      await user.save();

      return res.status(400).json({
        message: "OTP has expired. Please request a new OTP.",
      });
    }

    const submittedHash = hashOtp(otp);

    if (submittedHash !== user.verificationOtpHash) {
      return res.status(400).json({
        message: "Invalid OTP. Please try again.",
      });
    }

    user.isVerified = true;
    user.verificationOtpHash = null;
    user.verificationOtpExpiresAt = null;

    await user.save();

    return res.status(200).json({
      message: "Email verified successfully. You can now login.",
      isVerified: true,
    });
  } catch (error) {
    console.log("Verify Email Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// ===============================
// RESEND VERIFICATION OTP
// ===============================

export const resendVerificationOtp = async (req, res) => {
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
    }).select(
      "+verificationOtpHash +verificationOtpExpiresAt"
    );

    if (!user) {
      return res.status(404).json({
        message: "Account not found. Please register again.",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        message: "Email is already verified. Please login.",
      });
    }

    const otp = generateOtp();
    const otpHash = hashOtp(otp);

    const previousHash = user.verificationOtpHash;
    const previousExpiry = user.verificationOtpExpiresAt;

    user.verificationOtpHash = otpHash;
    user.verificationOtpExpiresAt = new Date(
      Date.now() + 10 * 60 * 1000
    );

    await user.save();

    try {
      await sendEmail(
        normalizedEmail,
        "ShopNest Email Verification OTP",
        `
          <div style="font-family:Arial,sans-serif;padding:20px;">
            <h2>ShopNest Email Verification</h2>

            <p>Your new verification OTP is:</p>

            <h1 style="color:#f97316;letter-spacing:5px;">
              ${otp}
            </h1>

            <p>This OTP expires in 10 minutes.</p>

            <p>Please do not share this OTP with anyone.</p>
          </div>
        `
      );
    } catch (emailError) {
      console.log(
        "Resend Verification Error:",
        emailError.message
      );

      // Restore the previous OTP if sending fails.
      user.verificationOtpHash = previousHash;
      user.verificationOtpExpiresAt = previousExpiry;

      await user.save();

      return res.status(503).json({
        message: "Unable to send OTP. Please try again later.",
      });
    }

    return res.status(200).json({
      message: "A new verification OTP has been sent to your email.",
    });
  } catch (error) {
    console.log("Resend OTP Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// ===============================
// LOGIN USER
// ===============================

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

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your email before logging in.",
        code: "EMAIL_NOT_VERIFIED",
        email: user.email,
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.log("Login Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// ===============================
// FORGOT PASSWORD - SEND OTP
// ===============================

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

    const otp = generateOtp();
    const otpHash = hashOtp(otp);

    user.emailOtpHash = otpHash;
    user.emailOtpExpiresAt = new Date(
      Date.now() + 10 * 60 * 1000
    );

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

// ===============================
// VERIFY RESET OTP
// ===============================

export const verifyResetOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (
      typeof email !== "string" ||
      (typeof otp !== "string" && typeof otp !== "number") ||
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

    const submittedHash = hashOtp(otp);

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

// ===============================
// RESET PASSWORD
// ===============================

export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (
      typeof email !== "string" ||
      typeof newPassword !== "string" ||
      (typeof otp !== "string" && typeof otp !== "number") ||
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

    const submittedHash = hashOtp(otp);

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
