import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Input change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }


    

      // Save token (optional)
      // localStorage.setItem("token", data.token);

      // Go to homepage
      navigate("/mainPage");

    } catch (err) {
      setError("Doesn't find the account ! Try to register first!");
      console.log(err)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen w-screen bg-black text-white px-4">
      <div className="bg-gray-900 rounded-2xl w-full max-w-md p-10 border border-gray-700 shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-6">Welcome Back</h2>
        <p className="text-gray-400 text-center mb-8">
          Login to continue shopping
        </p>

        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          {/* Email */}
          <input
            className="rounded-xl border border-gray-600 bg-transparent px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
          />

          {/* Password */}
          <input
            className="rounded-xl border border-gray-600 bg-transparent px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />

          {/* Error Message */}
          {error && (
            <p className="text-red-400 text-center text-sm">{error}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 duration-200 text-white py-3 rounded-xl text-lg font-semibold shadow-md disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-400">Don’t have an account?</p>

          <button
            onClick={() => navigate("/register")}
            className="mt-3 w-full border border-gray-600 hover:bg-gray-700 duration-200 py-3 rounded-xl font-medium"
          >
            Create an Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;