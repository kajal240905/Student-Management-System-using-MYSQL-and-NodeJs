import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleAction = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-black flex flex-col items-center justify-center px-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl w-full max-w-3xl p-8 text-white">
        <h1 className="text-4xl font-bold text-center mb-8 text-emerald-400">
          Admin Dashboard
        </h1>

        <p className="text-center text-gray-300 mb-6">
          Welcome, Admin! Here you can manage students, faculty, and courses.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <button
            onClick={() => handleAction("/admin/registerStudent")}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            ➕ Register Student
          </button>

          <button
            onClick={() => handleAction("/admin/registerFaculty")}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            🧑‍🏫 Register Faculty
          </button>

          <button
            onClick={() => handleAction("/admin/addCourse")}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            📚 Add Course
          </button>

          <button
            onClick={() => handleAction("/admin/enrollStudent")}
            className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            🎓 Enroll Student in Course
          </button>

          <button
            onClick={() => handleAction("/admin/profile")}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            👤 View Profile
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
