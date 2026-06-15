import React, { useState } from "react";
import axios from "axios";

const RegisterFaculty = () => {
  const [formData, setFormData] = useState({
    f_name: "",
    email_id: "",
    password: "",
    subject_id: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:3000/admin/registerFaculty",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );
      alert(res.data.message || "Faculty registered successfully!");
      setFormData({
        f_name: "",
        email_id: "",
        password: "",
        subject_id: "",
      });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error registering faculty");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-black flex items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl w-full max-w-lg p-8 text-white">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-400">
          Register Faculty
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="f_name"
            placeholder="Full Name"
            value={formData.f_name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="email"
            name="email_id"
            placeholder="Faculty Email"
            value={formData.email_id}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="text"
            name="subject_id"
            placeholder="Subject ID"
            value={formData.subject_id}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 font-semibold py-3 rounded-lg transition duration-300 hover:scale-105"
          >
            Register Faculty
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterFaculty;
