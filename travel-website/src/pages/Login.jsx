import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", form);
      login(res.data);
      navigate("/"); // login ശേഷം main website-ലേക്ക്
    } catch (err) {
      setError(err.response?.data?.message || "Login ചെയ്യാൻ പറ്റിയില്ല");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h2>Login</h2>
        {location.state?.registered && (
          <div className="auth-success">Register ആയി! ഇനി login ചെയ്യൂ.</div>
        )}
        {error && <div className="auth-error">{error}</div>}

        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={change} required />

        <button className="auth-btn" disabled={loading}>{loading ? "Please wait..." : "Login"}</button>
        <p>Account ഇല്ലേ? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}