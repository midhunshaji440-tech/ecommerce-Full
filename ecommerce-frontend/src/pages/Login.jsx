import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiArrowRight } from "react-icons/fi";
import axiosInstance from "../api/axiosInstance";
import { loginSuccess } from "../redux/slices/authSlice";
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const next =
    new URLSearchParams(location.search).get("next") ||
    location.state?.from ||
    "/";
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { data } = await axiosInstance.post("/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      dispatch(loginSuccess({ token: data.token, user: data.user }));
      navigate(next, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "We couldn’t sign you in. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-layout">
      <div className="auth-aside">
        <p className="eyebrow light-eyebrow">WELCOME BACK</p>
        <h2>
          Your next
          <br />
          good find is
          <br />
          <em>waiting.</em>
        </h2>
        <p>Sign in to pick up right where you left off.</p>
      </div>
      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <p className="eyebrow">YOUR SEREIN ACCOUNT</p>
          <h1>Sign in</h1>
          <p className="form-subtitle">Enter your details below to continue.</p>
          {error && <div className="alert alert-danger">{error}</div>}
          <label>
            Email address
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
            />
          </label>
          <button className="button button-dark full-button" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"} <FiArrowRight />
          </button>
          <p className="switch-auth">
            New to Serein? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
