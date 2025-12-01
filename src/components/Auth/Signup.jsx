import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { FaEnvelope, FaLock, FaUser, FaArrowRight } from "react-icons/fa";
import AuthInput from "./AuthInput";
import { mindtrack } from "../../assets/images";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { full_name, email, password, confirm_password } = formData;

    // Client-side validation
    if (!full_name || !email || !password || !confirm_password) {
      setError("All fields are required.");
      return;
    }
    if (password !== confirm_password) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      await api.post("/signup/", {
        full_name,
        email,
        password,
      });

      // Redirect after signup
      navigate("/login", { replace: true });
    } catch (err) {
      const apiMsg =
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        (typeof err?.response?.data === "string"
          ? err.response.data
          : Object.entries(err?.response?.data || {})
            .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
            .join(" ")) ||
        "Signup failed. Please try again.";
      setError(apiMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <img src={mindtrack} alt="MindTrack Logo" className="w-20 h-10 mb-10" />
          <h1 className="text-2xl font-bold text-gray-800">Mind Track</h1>
          <p className="text-gray-500 text-sm">Track habits, mood & productivity</p>
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-center mb-1">Create Account</h2>
        <p className="text-gray-500 text-center mb-6">Start your journey with us</p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            {
              label: "Full Name",
              name: "full_name",
              type: "text",
              placeholder: "John Doe",
              icon: FaUser,
            },
            {
              label: "Email",
              name: "email",
              type: "email",
              placeholder: "you@example.com",
              icon: FaEnvelope,
            },
            {
              label: "Password",
              name: "password",
              type: "password",
              placeholder: "••••••••",
              icon: FaLock,
            },
            {
              label: "Confirm Password",
              name: "confirm_password",
              type: "password",
              placeholder: "••••••••",
              icon: FaLock,
            },
          ].map((input) => (
            <div key={input.name}>
              <label htmlFor={input.name} className="block text-gray-600 text-sm mb-1">
                {input.label}
              </label>
              <AuthInput
                icon={input.icon}
                type={input.type}
                name={input.name}
                placeholder={input.placeholder}
                value={formData[input.name]}
                onChange={handleChange}
                required
              />
            </div>
          ))}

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
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
