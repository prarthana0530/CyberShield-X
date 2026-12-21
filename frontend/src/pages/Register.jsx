
import { Link } from "react-router-dom";
import React, { useState } from "react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (!formData.terms) {
      setMessage("Please accept the terms and conditions.");
      return;
    }

    setMessage("Registration form validated successfully!");
  };

  return (
    <div className="login-container">

      {/* LEFT SECTION */}

      <div className="login-left">

        <div className="brand">
          <div className="brand-icon">🛡️</div>
          <h2>
            CyberShield<span>-X</span>
          </h2>
        </div>

        <div className="login-content">

          <p className="welcome-text">
            JOIN CYBERSHIELD-X
          </p>

          <h1>
            Your Digital
            <span> Safety Starts Here.</span>
          </h1>

          <p className="login-description">
            Create your account and take control
            of your digital security. Explore
            cybersecurity tools, monitor activities
            and improve your online safety.
          </p>

          <div className="security-info">
            <span>🔐</span>
            <p>Stay Protected. Stay Informed.</p>
          </div>

        </div>

        <p className="copyright">
          © 2026 CyberShield-X. All rights reserved.
        </p>

      </div>

      {/* RIGHT SECTION */}

      <div className="login-right">

        <div className="login-card register-card">

          <div className="mobile-brand">
            🛡️ CyberShield-X
          </div>

          <div className="form-heading">
            <h2>Create Account</h2>
            <p>
              Join CyberShield-X and secure your digital world.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* FULL NAME */}

            <div className="input-group">
              <label>Full Name</label>

              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            {/* EMAIL */}

            <div className="input-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            {/* PASSWORD */}

            <div className="input-group">
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}

            <div className="input-group">
              <label>Confirm Password</label>

              <div className="password-field">
                <input
                  type={
                    showConfirmPassword ? "text" : "password"
                  }
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* TERMS */}

            <div className="terms-section">
              <label>
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                />

                <span>
                  I agree to the Terms and Conditions
                </span>
              </label>
            </div>

            {/* MESSAGE */}

            {message && (
              <p className="form-message" role="status">
                {message}
              </p>
            )}

            {/* REGISTER BUTTON */}

            <button
              type="submit"
              className="login-button"
            >
              Create Account →
            </button>

          </form>

          <div className="register-link">
            Already have an account?
            <Link to="/"> Sign In</Link>
          </div>

          <div className="secure-note">
            🔐 Your security matters to us.
          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
