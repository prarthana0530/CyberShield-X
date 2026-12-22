import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError(false);
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost/CyberShield-X/backend/api/login.php",
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email.trim(),
            password,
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

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Login failed.");
      }

      if (result.user) {
        localStorage.setItem("cybershield_user", JSON.stringify(result.user));
      }
      setMessage("Login successful! Redirecting...");
      setTimeout(() => navigate("/dashboard"), 300);

    } catch (err) {
      setError(true);
      setMessage(err instanceof TypeError
        ? "Unable to connect to the server. Check Apache/MySQL and CORS settings."
        : err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <section className="auth-showcase">
        <div className="brand"><h2>CyberShield<span>-X</span></h2></div>
        <div className="auth-showcase-content">
          <span className="auth-eyebrow">Security operations platform</span>
          <h1>Know what to trust before you click.</h1>
          <p>
            Scan URLs, review security alerts, and keep a clear view of digital
            risk from one professional workspace.
          </p>
          <div className="auth-feature-list">
            <div><strong>URL analysis</strong><span>Inspect potentially risky web addresses.</span></div>
            <div><strong>Threat intelligence</strong><span>Understand and prepare for common attacks.</span></div>
            <div><strong>Security reports</strong><span>Keep scan history organized and accessible.</span></div>
          </div>
        </div>
        <p className="copyright">© 2026 CyberShield-X. All rights reserved.</p>
      </section>

      <main className="auth-panel">
        <div className="login-card auth-card">
          <div className="mobile-brand">CyberShield<span>-X</span></div>
          <div className="form-heading">
            <span className="auth-form-kicker">Welcome back</span>
            <h2>Sign in to your workspace</h2>
            <p>Enter your account details to continue.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={150}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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

              <span className="forgot-disabled">
                Forgot Password?
              </span>
            </div>

            {message && (
              <p
                role="status"
                style={{
                  color: error ? "#dc3545" : "#198754",
                  fontSize: "13px",
                  marginBottom: "12px",
                }}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          <div className="register-link">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

          <div className="secure-note">
            Your information is protected.
          </div>

        </div>
      </main>

    </div>
  );
}

export default Login;