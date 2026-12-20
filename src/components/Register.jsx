import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "./AuthLayout";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password.length < 4) {
      setError("Use a password with at least 4 characters.");
      return;
    }
    setIsLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      navigate("/");
    } catch (err) {
      setError("The account couldn't be created. Try again in a moment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create account"
      intro="Save your details for faster checkout."
      error={error}
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-signal hover:text-signal-deep">Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="field-label">Full name</label>
          <input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required className="field" />
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required className="field" />
        </div>
        <div>
          <label htmlFor="password" className="field-label">Password</label>
          <input id="password" type="password" name="password" autoComplete="new-password" aria-describedby="pw-hint" value={formData.password} onChange={handleChange} required className="field" />
          <p id="pw-hint" className="mt-1.5 text-sm text-steel">At least 4 characters.</p>
        </div>
        <button type="submit" disabled={isLoading} className="btn-primary w-full py-3.5 text-base">
          {isLoading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Register;
