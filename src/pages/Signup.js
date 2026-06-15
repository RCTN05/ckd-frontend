import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API = process.env.REACT_APP_API_URL + "/api/auth";

const ROLE_FIELDS = {
  doctor: [
    { label: "Full Name",       key: "name",           type: "text",     placeholder: "Dr. Arjun Reddy" },
    { label: "Specialization",  key: "specialization", type: "text",     placeholder: "Nephrologist" },
    { label: "Email",           key: "email",          type: "email",    placeholder: "doctor@hospital.com" },
    { label: "Phone",           key: "phone",          type: "tel",      placeholder: "+91 98765 43210" },
    { label: "License No.",     key: "license",        type: "text",     placeholder: "MCI-2024-XXXXX" },
    { label: "Password",        key: "password",       type: "password", placeholder: "Min. 8 characters" },
  ],
  technician: [
    { label: "Full Name", key: "name",     type: "text",     placeholder: "Ravi Kumar" },
    { label: "Email",     key: "email",    type: "email",    placeholder: "tech@hospital.com" },
    { label: "Phone",     key: "phone",    type: "tel",      placeholder: "+91 98765 43210" },
    { label: "Password",  key: "password", type: "password", placeholder: "Min. 8 characters" },
  ],
  admin: [
    { label: "Full Name", key: "name",     type: "text",     placeholder: "Admin Name" },
    { label: "Email",     key: "email",    type: "email",    placeholder: "admin@hospital.com" },
    { label: "Phone",     key: "phone",    type: "tel",      placeholder: "+91 98765 43210" },
    { label: "Password",  key: "password", type: "password", placeholder: "Min. 8 characters" },
  ],
};

const ROLE_ICON = { doctor: "🩺", technician: "🔬", admin: "🛡️" };

export default function Signup() {
  const [role, setRole]       = useState("doctor");
  const [form, setForm]       = useState({});
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleRoleChange(e) {
    setRole(e.target.value);
    setForm({});   // clear fields when role changes
    setError("");
  }

  async function handleSubmit() {
    setLoading(true);
    setError("");

    // basic validation
    const fields = ROLE_FIELDS[role];
    for (const f of fields) {
      if (!form[f.key] || form[f.key].trim() === "") {
        setError(`${f.label} is required.`);
        setLoading(false);
        return;
      }
    }

    try {
      const res = await fetch(`${API}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, role }),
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
      <div className="card" style={{ width: "100%", maxWidth: 440, padding: "2.5rem" }}>

        {/* HEADER */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            width: 52, height: 52, borderRadius: "50%",
            background: "var(--teal-glow)", border: "1px solid rgba(15,186,140,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, margin: "0 auto 1rem",
          }}>
            {ROLE_ICON[role]}
          </div>
          <h1 style={{ fontSize: "1.4rem", fontWeight: 600, marginBottom: "0.25rem" }}>Create account</h1>
          <p style={{ fontSize: "0.85rem", color: "var(--text-dim)" }}>Join CKD Clinical Support</p>
        </div>

        {/* ERROR */}
        {error && (
          <div style={{
            background: "rgba(240,82,82,0.1)", border: "1px solid rgba(240,82,82,0.3)",
            borderRadius: 8, padding: "0.75rem 1rem", marginBottom: "1.25rem",
            fontSize: "0.85rem", color: "#f05252",
          }}>
            ⚠️ {error}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

          {/* ROLE SELECTOR — always first */}
          <div>
            <label style={labelStyle}>Role</label>
            <select value={role} onChange={handleRoleChange} style={{ ...inputStyle, appearance: "none" }}>
              <option value="doctor">Doctor</option>
              <option value="technician">Technician</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* DYNAMIC FIELDS based on role */}
          {ROLE_FIELDS[role].map(({ label, key, type, placeholder }) => (
            <div key={key}>
              <label style={labelStyle}>{label}</label>
              <input
                type={type}
                placeholder={placeholder}
                value={form[key] || ""}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                style={inputStyle}
              />
            </div>
          ))}

          <button onClick={handleSubmit} disabled={loading} style={btnStyle}>
            {loading ? "Creating account…" : "Create account"}
          </button>
        </div>

        <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: "var(--text-dim)" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#0fba8c", textDecoration: "none" }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}

const labelStyle = {
  fontSize: "0.78rem", color: "var(--text-dim)", display: "block",
  marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em",
};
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