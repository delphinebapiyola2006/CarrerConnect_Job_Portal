import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, ArrowRight, ShieldCheck } from "lucide-react";
import { API_URL } from "../api.js";

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("jobportalToken", data.token);
      localStorage.setItem("jobportalUser", JSON.stringify(data.user));
      setUser(data.user);
      navigate("/dashboard");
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
          <span className="overline light">YOUR CAREER, IN MOTION</span>
          <h1>Find work that<br /><em>moves you forward.</em></h1>
          <p>A clearer, calmer way to discover opportunities, manage applications and shape your next chapter.</p>
          <div className="visual-note"><ShieldCheck size={18} /> Your career workspace, all in one place</div>
        </div>
        <div className="visual-bottom">DISCOVER · APPLY · GROW</div>
      </div>
      <div className="auth-side">
        <div className="auth-card">
          <span className="overline">WELCOME BACK</span>
          <h2>Sign in to CareerConnect</h2>
          <p className="auth-subtitle">Pick up where your career journey left off.</p>
          <form onSubmit={handleSubmit}>
            <label>Email address</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Enter your password" required />
            {error && <div className="form-error">{error}</div>}
            <button className="btn-primary auth-submit" disabled={loading}>{loading ? "Signing in..." : <>Sign in <ArrowRight size={17} /></>}</button>
          </form>
          <p className="auth-switch">New to CareerConnect? <Link to="/signup">Create an account</Link></p>
          <div className="auth-secure"><ShieldCheck size={15} /> Secure sign-in with encrypted password storage</div>
        </div>
      </div>
    </div>
  );
}
