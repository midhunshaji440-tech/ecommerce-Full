import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiArrowRight } from "react-icons/fi";
import axiosInstance from "../api/axiosInstance";
import { loginSuccess } from "../redux/slices/authSlice";
export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    place: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { data } = await axiosInstance.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      dispatch(loginSuccess({ token: data.token, user: data.user }));
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "We couldn’t create your account. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-layout">
      <div className="auth-aside">
        <p className="eyebrow light-eyebrow">A MORE CONSIDERED EVERYDAY</p>
        <h2>
          Good things
          <br />
          are better
          <br />
          <em>shared.</em>
        </h2>
        <p>Create an account to make your Serein experience yours.</p>
      </div>
      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <p className="eyebrow">JOIN THE COMMUNITY</p>
          <h1>Create account</h1>
          <p className="form-subtitle">A few details and you’re all set.</p>
          {error && <div className="alert alert-danger">{error}</div>}
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              required
              value={form.name}
              onChange={change}
              placeholder="Your name"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={change}
              placeholder="you@example.com"
            />
          </label>
          <div className="form-row">
            <label>
              Phone
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={change}
                placeholder="Optional"
              />
            </label>
            <label>
              City
              <input
                name="place"
                autoComplete="address-level2"
                value={form.place}
                onChange={change}
                placeholder="Optional"
              />
            </label>
          </div>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength="6"
              required
              value={form.password}
              onChange={change}
              placeholder="At least 6 characters"
            />
          </label>
          <button className="button button-dark full-button" disabled={busy}>
            {busy ? "Creating account…" : "Create account"} <FiArrowRight />
          </button>
          <p className="switch-auth">
            Already a member? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
