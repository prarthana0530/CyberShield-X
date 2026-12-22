
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError(false);

    if (formData.password !== formData.confirmPassword) {
      setError(true);
      setMessage("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError(true);
      setMessage("Please accept the terms and conditions.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost/CyberShield-X/backend/api/register.php",
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            full_name: formData.full_name.trim(),
            email: formData.email.trim(),
            password: formData.password,
          }),
        }
      );

      const text = await response.text();
      let result;
      try {
        result = text ? JSON.parse(text) : {};
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(result.message || "Registration failed.");
      }

      setMessage(result.message);

      setFormData({
        full_name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => navigate("/"), 1500);

    } catch (err) {
      setError(true);
      setMessage(err instanceof TypeError
        ? "Unable to connect to the server. Check Apache/MySQL and CORS settings."
        : err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <section className="auth-showcase">
        <div className="brand"><h2>CyberShield<span>-X</span></h2></div>
        <div className="auth-showcase-content">
          <span className="auth-eyebrow">Built for safer decisions</span>
          <h1>Build a safer digital routine.</h1>
          <p>
            Create an account to access URL analysis, threat guidance, alerts,
            and scan reporting from a single workspace.
          </p>
          <div className="auth-feature-list">
            <div><strong>Clear risk signals</strong><span>Review findings in understandable detail.</span></div>
            <div><strong>Organized history</strong><span>Return to previous reports when needed.</span></div>
            <div><strong>Practical guidance</strong><span>Learn how to respond to common threats.</span></div>
          </div>
        </div>
        <p className="copyright">© 2026 CyberShield-X</p>
      </section>

      <main className="auth-panel">
        <div className="login-card auth-card register-card">
          <div className="mobile-brand">CyberShield<span>-X</span></div>
          <div className="form-heading">
            <span className="auth-form-kicker">Create account</span>
            <h2>Start your security workspace</h2>
            <p>Enter your details to create an account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="full_name">Full name</label>
              <input id="full_name" type="text" name="full_name" placeholder="Your full name" value={formData.full_name} onChange={handleChange} maxLength={100} required />
            </div>
            <div className="input-group">
              <label htmlFor="register_email">Email address</label>
              <input id="register_email" type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} maxLength={150} required />
            </div>
            <div className="input-group">
              <label htmlFor="register_password">Password</label>
              <input id="register_password" type={showPassword ? "text" : "password"} name="password" placeholder="Minimum 8 characters" value={formData.password} onChange={handleChange} minLength={8} maxLength={72} required />
            </div>
            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm password</label>
              <input id="confirmPassword" type={showPassword ? "text" : "password"} name="confirmPassword" placeholder="Re-enter your password" value={formData.confirmPassword} onChange={handleChange} required />
            </div>

            <label className="auth-check">
              <input type="checkbox" checked={showPassword} onChange={() => setShowPassword(!showPassword)} />
              Show passwords
            </label>
            <label className="auth-check">
              <input type="checkbox" checked={acceptedTerms} onChange={() => setAcceptedTerms(!acceptedTerms)} />
              I accept the terms and conditions.
            </label>

            {message && <p role="status" style={{ color: error ? "#ff91a2" : "#75e6b4" }}>{message}</p>}
            <button type="submit" disabled={loading}>{loading ? "Creating Account..." : "Create Account"}</button>
          </form>

          <p className="auth-switch">Already have an account? <Link to="/">Sign in</Link></p>
        </div>
      </main>
    </div>
  );
}

export default Register;