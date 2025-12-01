import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import AuthInput from "./AuthInput";
import { mindtrack } from "../../assets/images";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.type]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/login/", formData);
      const { token, user_id, email, full_name } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify({ user_id, email, full_name }));

      navigate("/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <img src={mindtrack} alt="MindTrack Logo" className="w-12 mb-3" />
          <h1 className="text-2xl font-bold text-gray-800">Mind Track</h1>
          <p className="text-gray-500 text-sm">Track habits, mood & productivity</p>
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-center mb-1">Welcome Back</h2>
        <p className="text-gray-500 text-center mb-6">
          Sign in to continue your journey
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-600 text-sm mb-1">Email</label>
            <AuthInput
              icon={FaEnvelope}
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-1">Password</label>
            <AuthInput
              icon={FaLock}
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center font-medium">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex justify-center items-center gap-2 py-2 rounded-lg text-white font-medium transition-all duration-300 ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              }`}
          >
            <FaArrowRight />
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
