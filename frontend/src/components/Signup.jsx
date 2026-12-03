import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, ArrowRight } from "lucide-react";
import { API_URL } from "../api.js";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Signup failed");
      setSuccess("Account created. Redirecting to login...");
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setError(err.message || "Could not connect to the server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-visual">
        <div className="auth-brand"><div className="brand-icon"><BriefcaseBusiness size={22} /></div><strong>CareerConnect</strong></div>
        <div className="visual-copy">
          <span className="overline light">MAKE YOUR NEXT MOVE</span>
          <h1>Good things<br /><em>start somewhere.</em></h1>
          <p>Create your profile, explore meaningful roles and keep every application organised.</p>
          <div className="visual-note">A thoughtful space for your next opportunity.</div>
        </div>
        <div className="visual-bottom">DISCOVER · APPLY · GROW</div>
      </div>
      <div className="auth-side">
        <div className="auth-card">
          <span className="overline">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">Set up your personal career workspace.</p>
          <form onSubmit={handleSubmit}>
            <label>Full name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
            <label>Email address</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="At least 8 characters" minLength="8" required />
            <label>Confirm password</label>
            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Enter password again" required />
            {error && <div className="form-error">{error}</div>}
            {success && <div className="form-success">{success}</div>}
            <button className="btn-primary auth-submit" disabled={loading}>{loading ? "Creating account..." : <>Create account <ArrowRight size={17} /></>}</button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
