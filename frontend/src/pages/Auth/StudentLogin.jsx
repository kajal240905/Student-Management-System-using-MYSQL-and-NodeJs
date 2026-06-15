import React, { useState } from "react";
import axios from "axios";

function StudentLogin() {
  const [roll_no, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/student/loginStudent",
        { roll_no, email, password },
        { withCredentials: true }
      );

      alert(response.data.message);
      localStorage.setItem("token", response.data.token);
      window.location.href = "/student/dashboard";
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-sky-100 via-blue-200 to-blue-300 relative overflow-hidden">
      {/* Decorative floating circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 opacity-20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-sky-300 opacity-30 blur-3xl rounded-full animate-pulse"></div>

      <div className="relative z-10 bg-white/70 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-[380px] border border-blue-100">
        <h2 className="text-4xl font-bold text-center mb-6 text-blue-700 drop-shadow-sm">
          Student Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="text"
            placeholder="Roll Number"
            value={roll_no}
            onChange={(e) => setRollNo(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-blue-50/70 border border-blue-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-blue-50/70 border border-blue-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-blue-50/70 border border-blue-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300"
          />

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300"
          >
            Login
          </button>
        </form>

        
      </div>
    </div>
  );
}

export default StudentLogin;
