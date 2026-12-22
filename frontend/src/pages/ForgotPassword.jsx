
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await api.post("/auth/forgot-password", {
        email,
      });

      setSuccess(response.data.message);
      setStep(2);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to send OTP. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await api.post("/auth/verify-reset-otp", {
        email,
        otp,
      });

      setSuccess(response.data.message);
      setStep(3);
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/reset-password", {
        email,
        otp,
        newPassword,
      });

      setSuccess(response.data.message);
      setStep(4);
    } catch (err) {
      setError(
        err.response?.data?.message || "Password reset failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="forgot-page">
      <div className="forgot-card">
        {step === 1 && (
          <>
            <h1>Forgot Password?</h1>
            <p>Enter your registered email to receive an OTP.</p>

            <form onSubmit={handleSendOtp}>
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </form>
          </>
        )}

        {step === 2 && (
          <>
            <h1>Verify OTP</h1>
            <p>Enter the 6-digit OTP sent to your email.</p>

            <form onSubmit={handleVerifyOtp}>
              <label>OTP</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, ""))
                }
                required
              />

              <button type="submit" disabled={loading || otp.length !== 6}>
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </form>

            <button
              type="button"
              className="forgot-back-button"
              onClick={() => {
                setStep(1);
                setError("");
                setSuccess("");
              }}
            >
              Change Email
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <h1>Reset Password</h1>
            <p>Create your new password.</p>

            <form onSubmit={handleResetPassword}>
              <label>New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
                required
              />

              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={8}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
          </>
        )}

        {step === 4 && (
          <>
            <h1>Password Changed!</h1>
            <p>Your password has been reset successfully.</p>
            <Link to="/login" className="forgot-login-link">
              Go to Login
            </Link>
          </>
        )}

        {error && <div className="forgot-error">{error}</div>}
        {success && step !== 4 && (
          <div className="forgot-success">{success}</div>
        )}

        {step !== 4 && (
          <p className="forgot-login-text">
            Remember your password? <Link to="/login">Login</Link>
          </p>
        )}
      </div>
    </main>
  );
};

export default ForgotPassword;
