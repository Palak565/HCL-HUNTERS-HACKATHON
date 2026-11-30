import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register, errorMessage } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await register(form);
      saveSession(data.token, data.user);
      navigate("/documents");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <h1>Create account</h1>
      <form onSubmit={onSubmit}>
        <label>Full name
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={onChange} required />
        </label>
        <label>Password
          <input name="password" type="password" minLength={6} value={form.password} onChange={onChange} required />
        </label>
        <label>Phone (optional)
          <input name="phone" type="tel" value={form.phone} onChange={onChange} />
        </label>
        {error && <p className="error">{error}</p>}
        <button disabled={loading}>{loading ? "Creating…" : "Create account"}</button>
      </form>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </div>
  );
}