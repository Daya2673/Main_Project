import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({ fullName: "", mobile: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      setError(err.response?.data?.message || "Register ചെയ്യാൻ പറ്റിയില്ല");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h2>Register</h2>
        {error && <div className="auth-error">{error}</div>}

        <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={change} required />
        <input name="mobile" placeholder="Mobile Number" value={form.mobile} onChange={change} maxLength={10} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={change} required />

        <button className="auth-btn" disabled={loading}>{loading ? "Please wait..." : "Register"}</button>
        <p>ഇതിനകം account ഉണ്ടോ? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}