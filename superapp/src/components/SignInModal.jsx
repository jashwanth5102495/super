import React, { useState } from "react";

export default function SignInModal({ onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: hook into real auth; for now just close
    onClose && onClose();
  };

  return (
    <div className="signin-overlay" onClick={onClose}>
      <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="brand-row">
          <div className="brand-icon">▲</div>
          <div className="brand-text">Arcana</div>
        </div>

        <h2 className="signin-title">Sign in</h2>

        <form onSubmit={handleSubmit} className="signin-form">
          <label className="form-label">Email Address</label>
          <div className="input-wrap">
            <span className="input-icon">✉️</span>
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
          <div className="input-wrap">
            <span className="input-icon">🔒</span>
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

          <button type="submit" className="signin-btn">Sign in</button>

          <div className="support-row">
            <span>
              Don't have an account? <a href="#" className="link">Sign up</a>
            </span>
            <a href="#" className="link">Forgot Password</a>
          </div>
        </form>

        <div className="social-row">
          <button className="social-btn google" aria-label="Sign in with Google">
            <span className="social-icon">G</span>
          </button>
          <button className="social-btn github" aria-label="Sign in with GitHub">
            <span className="social-icon">{`{}`}</span>
          </button>
          <button className="social-btn facebook" aria-label="Sign in with Facebook">
            <span className="social-icon">f</span>
          </button>
        </div>

        <button className="close-x" onClick={onClose} aria-label="Close">×</button>
      </div>
    </div>
  );
}