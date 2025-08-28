import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";
import { login } from "../services/authService";
import { saveToken } from "../utils/tokenUtils";
import { validateLoginForm } from "../utils/formValidator";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/AuthStyles.css";
import {
  showError,
  showSuccess,
} from "../services/ToastService/toastContainer";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateLoginForm({ email, password });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showError("Please fix the highlighted errors.");
      return;
    }

    setErrors({});

    try {
      const data = await login(email, password);
      saveToken(data.token);
      dispatch(setCredentials({ token: data.token, user: data.user }));
      showSuccess("Login successful! 🚀");
      navigate("/");

      // redirect logic here
    } catch (err: unknown) {
      if (err instanceof Error) {
        showError(err.message);
      } else {
        showError("Login failed. Try again.");
      }
    }
  };

  return (
    <div className="form-bg">
      <div className="form-card">
        <h2 className="form-title">Sign In</h2>
        <form onSubmit={handleSubmit} className="form-main">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="form-input"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="form-input"
          />
          {errors.password && (
            <span className="form-error">{errors.password}</span>
          )}
          <button type="submit" className="form-btn">
            Login
          </button>
        </form>
        <div className="form-links">
          <Link to="/register" className="form-link">
            Don't have an account? Register now
          </Link>
          <Link to="/forgot-password" className="form-link">
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
