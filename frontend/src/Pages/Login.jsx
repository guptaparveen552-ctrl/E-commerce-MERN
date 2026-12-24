import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../Styles/auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to log in. Please check your details.");
        return;
      }

      login(data);
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
      setError("Could not reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <header className="auth-heading">
          <p className="auth-eyebrow">QuickShop account</p>
          <h1>Welcome back</h1>
          <p>Sign in to continue shopping.</p>
        </header>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <label className="auth-field" htmlFor="login-email">
          <span>Email address</span>
          <input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label className="auth-field" htmlFor="login-password">
          <span>Password</span>
          <input
            id="login-password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        <button type="submit" className="btn" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
        <div className="auth-form-footer">
          <span>New to QuickShop?</span>
          <Link to="/register">Create an account</Link>
        </div>
      </form>
    </main>
  );
};

export default Login;
