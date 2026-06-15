import React, { useState } from "react";
import axios from "axios";

function FacultyLogin() {
  const [email_id, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/faculty/loginFaculty",
        { email_id, password },
        { withCredentials: true }
      );

      alert(response.data.message);
      localStorage.setItem("token", response.data.token);
      window.location.href = "/faculty/dashboard";
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-900 via-gray-900 to-black text-white px-4">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-lg w-full max-w-md border border-blue-600/40">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-400">
          👨‍🏫 Faculty Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-2">Email ID</label>
            <input
              type="email"
              value={email_id}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your faculty email"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition-all duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default FacultyLogin;
