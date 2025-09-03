import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";


const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send login data to the backend's /login endpoint
      const res = await axios.post('http://localhost:3001/login', formData);
      
      // If the backend returns a success message
      alert(res.data.message);
      console.log("Login successful!", res.data);
      
      // Navigate to the home page
      navigate("/home");

    } catch (error) {
      // Handle errors from the backend
      console.error("Login error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Login failed!");
    }
  };

  return (
    <div  className="flex items-center justify-center min-h-screen bg-cover bg-center bg-gray-100"
      style={{ backgroundImage: "url('/Auth-background.jpg')" }}
    >
      <form className="" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-bold mb-6">Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border border-gray-300 p-2 mb-4 rounded-lg w-full"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="border border-gray-300 p-2 mb-4 rounded-lg w-full"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
        >
          Login
        </button>

        <Link to="/register" className=" text-center block mt-4 text-blue-600 hover:underline">
          New user ? Register here
        </Link>
      </form>
    </div>
  );
};

export default Login;