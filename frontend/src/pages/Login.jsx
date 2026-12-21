import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import React, { useState } from "react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="login-container">

      {/* Left Section */}
      <div className="login-left">

        <div className="brand">
          <div className="brand-icon">🛡️</div>
          <h2>CyberShield<span>-X</span></h2>
        </div>

        <div className="login-content">
          <p className="welcome-text">WELCOME BACK</p>

          <h1>
            Secure Your Digital
            <span> World.</span>
          </h1>

          <p className="login-description">
            Your security journey starts here.
            Monitor threats, protect your data
            and stay one step ahead of cyber risks.
          </p>

          <div className="security-info">
            <span>🔒</span>
            <p>Your Security. Our Priority.</p>
          </div>
        </div>

        <p className="copyright">
          © 2026 CyberShield-X. All rights reserved.
        </p>

      </div>

      {/* Right Section */}
      <div className="login-right">

        <div className="login-card">

          <div className="mobile-brand">
            🛡️ CyberShield-X
          </div>

          <div className="form-heading">
            <h2>Welcome Back!</h2>
            <p>Sign in to access your security dashboard.</p>
          </div>

                <form
        onSubmit={(e) => {
            e.preventDefault();
            navigate("/dashboard");
        }}
>

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#forgot">Forgot Password?</a>
            </div>

            <button type="submit" className="login-button">
              Sign In →
            </button>

          </form>

          <div className="register-link">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

          <div className="secure-note">
            🔐 Your information is protected.
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
