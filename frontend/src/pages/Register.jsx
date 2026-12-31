import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/useShop";
import api from "../services/api";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const { showNotification } = useShop();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      const email = response.data.email || formData.email;

      showNotification({
        type: "success",
        message: "OTP sent to your email. Please verify your account.",
      });

      navigate(`/verify-email?email=${encodeURIComponent(email)}`);
    } catch (err) {
      const errorData = err.response?.data;

      if (errorData?.code === "EMAIL_NOT_VERIFIED" && errorData.email) {
        showNotification({
          type: "info",
          message: "Your email is not verified. Please verify it.",
        });

        navigate(
          `/verify-email?email=${encodeURIComponent(errorData.email)}`
        );

        return;
      }

      showNotification({
        type: "error",
        message:
          errorData?.message || "Registration failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">
      <div className="register-card">
        <h1>Create Account</h1>

        <p className="register-subtitle">
          Join ShopNest and start shopping.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="register-form-group">
            <label htmlFor="name">Full Name</label>

            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              maxLength={50}
              required
            />
          </div>

          <div className="register-form-group">
            <label htmlFor="register-email">Email Address</label>

            <input
              id="register-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="register-form-group">
            <label htmlFor="register-password">Password</label>

            <div className="register-password-wrapper">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <small className="register-password-hint">
              Use at least 8 characters with uppercase, lowercase and a number.
            </small>
          </div>

          <button
            type="submit"
            className="register-submit-btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="register-login-text">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;