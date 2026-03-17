import React, { useState } from "react";
import "./SignUp.css";
import { useGoogleLogin } from "@react-oauth/google";
import { useNavigate, useLocation } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const from = params.get("from");
  const skipTarget = from === "tiktok" ? "/upload" : "/products/new";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const googleLogin = clientId
    ? useGoogleLogin({
        onSuccess: (tokenResponse) => {
          console.log("Google OAuth success", tokenResponse);
          alert("Google signup success (token in console)");
          navigate(skipTarget);
        },
        onError: () => alert("Google signup failed. Check client ID configuration."),
      })
    : () => alert("Google OAuth is not configured. Please set VITE_GOOGLE_CLIENT_ID in your .env and restart dev server.");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Signed up! (stub)");
    navigate(skipTarget);
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="brand-row">
          <div className="brand-icon">▲</div>
          <div className="brand-text">Arcana</div>
        </div>

        <h2 className="signup-title">Sign up</h2>

        <form onSubmit={handleSubmit} className="signup-form">
          <label className="form-label">Email Address</label>
          <div className="input-wrap no-icon">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Johndoe@gmail.com"
              className="text-input"
              required
            />
          </div>

          <label className="form-label">Password</label>
          <div className="input-wrap no-icon">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="•••••••"
              className="text-input"
              required
            />
          </div>

          <div className="row between">
            <label className="remember">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <span>Remember me</span>
            </label>
          </div>

          <button type="submit" className="primary-btn">Sign up</button>

          <div className="support-row">
            <span>
              Already have an account? <a href="#" className="link">Sign in</a>
            </span>
            <a href="#" className="link">Forgot Password</a>
          </div>
        </form>

        <div className="social-row">
          <button
            className="google-btn"
            onClick={() => googleLogin()}
            disabled={!clientId}
            aria-label="Sign up with Google"
          >
            <span className="google-g">G</span>
            <span className="google-label">Google</span>
          </button>
        </div>

        <div className="social-row">
          <button className="skip-btn" onClick={() => navigate(skipTarget)} aria-label="Skip login">
            Skip login
          </button>
        </div>
      </div>
    </div>
  );
}