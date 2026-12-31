import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useShop } from "../context/useShop";
import api from "../services/api";
import "./VerifyEmail.css";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showNotification } = useShop();

  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setOtp(value);
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!email) {
      showNotification({
        type: "error",
        message: "Email address is missing. Please register again.",
      });
      return;
    }

    if (otp.length !== 6) {
      showNotification({
        type: "error",
        message: "Please enter the complete 6-digit OTP.",
      });
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/verify-email", {
        email,
        otp,
      });

      showNotification({
        type: "success",
        message: response.data.message || "Email verified successfully!",
      });

      navigate("/login", { replace: true });
    } catch (err) {
      showNotification({
        type: "error",
        message:
          err.response?.data?.message ||
          "OTP verification failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!email) {
      showNotification({
        type: "error",
        message: "Email address is missing.",
      });
      return;
    }

    try {
      setResending(true);

      const response = await api.post("/auth/resend-verification-otp", {
        email,
      });

      setOtp("");

      showNotification({
        type: "success",
        message: response.data.message || "A new OTP has been sent.",
      });
    } catch (err) {
      showNotification({
        type: "error",
        message:
          err.response?.data?.message ||
          "Unable to resend OTP. Please try again.",
      });
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="verify-email-page">
      <div className="verify-email-card">
        <div className="verify-email-icon">
          <span>✉</span>
        </div>

        <h1>Verify Your Email</h1>

        <p className="verify-email-subtitle">
          We have sent a 6-digit verification code to:
        </p>

        <p className="verify-email-address">
          {email || "Email address not found"}
        </p>

        <form onSubmit={handleVerify}>
          <div className="verify-email-form-group">
            <label htmlFor="verification-otp">Verification Code</label>

            <input
              id="verification-otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={handleOtpChange}
              maxLength={6}
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="verify-email-submit"
            disabled={loading || otp.length !== 6}
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <div className="verify-email-resend">
          <p>Didn't receive the verification code?</p>

          <button
            type="button"
            onClick={handleResendOtp}
            disabled={resending || loading}
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>
        </div>

        <Link to="/login" className="verify-email-login-link">
          Back to Login
        </Link>
      </div>
    </main>
  );
};

export default VerifyEmail;