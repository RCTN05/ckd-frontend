import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API = process.env.REACT_APP_API_URL + "/api/auth";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      localStorage.setItem("ckd_token", data.token);
      localStorage.setItem("ckd_user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div className="card" style={{ width: "100%", maxWidth: 400, padding: "2.5rem" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            width: 52, height: 52, borderRadius: "50%",
            background: "var(--teal-glow)", border: "1px solid rgba(15,186,140,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, margin: "0 auto 1rem"
          }}></div>
          <h1 style={{ fontSize: "1.4rem", fontWeight: 600, marginBottom: "0.25rem" }}>Welcome back</h1>
          <p style={{ fontSize: "0.85rem", color: "var(--text-dim)" }}>Sign in to CKD Clinical Support</p>
        </div>

        {error && (
          <div style={{ background: "rgba(240,82,82,0.1)", border: "1px solid rgba(240,82,82,0.3)", borderRadius: 8, padding: "0.75rem 1rem", marginBottom: "1.25rem", fontSize: "0.85rem", color: "#f05252" }}>
            {error}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ fontSize: "0.78rem", color: "var(--text-dim)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Email</label>
            <input
              type="email" placeholder="doctor@hospital.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={{ fontSize: "0.78rem", color: "var(--text-dim)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Password</label>
            <input
              type="password" placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={inputStyle}
            />
          </div>
          <button onClick={handleSubmit} disabled={loading} style={btnStyle}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </div>

        <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: "var(--text-dim)" }}>
          No account?{" "}
          <Link to="/signup" style={{ color: "#0fba8c", textDecoration: "none" }}>Create one</Link>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "0.65rem 0.85rem", borderRadius: 8,
  background: "var(--navy-3)", border: "1px solid var(--border)",
  color: "var(--text)", fontSize: "0.9rem", outline: "none", boxSizing: "border-box",
};
const btnStyle = {
  width: "100%", padding: "0.75rem", borderRadius: 8,
  background: "#0fba8c", border: "none", color: "#fff",
  fontWeight: 600, fontSize: "0.95rem", cursor: "pointer", marginTop: 4,
};