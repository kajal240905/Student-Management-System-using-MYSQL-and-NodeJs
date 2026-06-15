import React from "react";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();

  const handleAction = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-black flex flex-col items-center justify-center px-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl w-full max-w-3xl p-8 text-white">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-400">
          🎓 Student Dashboard
        </h1>

        <p className="text-center text-gray-300 mb-6">
          Welcome, Student! Here you can check your profile, marks, attendance, and courses.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <button
            onClick={() => handleAction("/student/profile")}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            👤 View Profile
          </button>

          <button
            onClick={() => handleAction("/student/marks")}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            📊 View Marks
          </button>

          <button
            onClick={() => handleAction("/student/attendance")}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            📅 View Attendance
          </button>

         

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition duration-300 hover:scale-105 col-span-full"
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
