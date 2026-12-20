import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "./AuthLayout";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate("/");
    } catch (err) {
      setError("That email and password don't match an account. Check them and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      intro="Sign in to see your orders and saved details."
      error={error}
      footer={
        <>
          New here?{" "}
          <Link to="/register" className="font-semibold text-signal hover:text-signal-deep">Create an account</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required className="field" />
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="password" className="field-label">Password</label>
            <Link to="/forgot-password" className="text-sm text-steel hover:text-ink">Forgot password?</Link>
          </div>
          <input id="password" type="password" name="password" autoComplete="current-password" value={formData.password} onChange={handleChange} required className="field" />
        </div>
        <label className="flex items-center gap-2 text-sm text-steel">
          <input type="checkbox" className="h-4 w-4 rounded border-rule accent-signal" />
          Keep me signed in
        </label>
        <button type="submit" disabled={isLoading} className="btn-primary w-full py-3.5 text-base">
          {isLoading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
