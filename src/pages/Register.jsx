import React, { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // handle change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Register failed");
        setLoading(false);
        return;
      }

      alert("Account created successfully!");

    } catch (error) {
      console.log(error);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen w-screen bg-gray-900 text-white">
      <div className="bg-gray-900 rounded-2xl w-112.5 p-10 border border-gray-600 shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-10">Create Account</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="rounded-xl border border-gray-500 p-3 bg-gray-700 focus:outline-none"
            type="text"
            placeholder="Username"
            required
          />

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="rounded-xl border border-gray-500 p-3 bg-gray-700 focus:outline-none"
            type="email"
            placeholder="Email"
            required
          />

          <input
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="rounded-xl border border-gray-500 p-3 bg-gray-700 focus:outline-none"
            type="password"
            placeholder="Password"
            required
          />

          {error && (
            <p className="text-center text-red-400 text-sm">{error}</p>
          )}

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 py-3 rounded-xl mt-2 font-semibold"
          >
            {loading ? "Processing..." : "Register"}
          </button>

          <p className="text-center mt-4 text-gray-400">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;