import React from "react";
import { useNavigate } from "react-router-dom";

function LoginOptions() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4">
      <h1 className="text-4xl font-extrabold mb-12 text-emerald-400">
       STUDENT MANAGEMENT SYSTEM
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-5xl">
        {/* Student Card */}
        <div
          onClick={() => navigate("/student/login")}
          className="bg-gray-800 border border-gray-700 hover:border-emerald-400 hover:shadow-emerald-400/50 transition-all duration-300 p-8 rounded-2xl cursor-pointer text-center transform hover:scale-105"
        >
          <h2 className="text-2xl font-semibold mb-4 text-emerald-400">🎓 Student</h2>
          <p className="text-gray-400">
            Access your profile, marks, and attendance.
          </p>
        </div>

        {/* Faculty Card */}
        <div
          onClick={() => navigate("/faculty/login")}
          className="bg-gray-800 border border-gray-700 hover:border-indigo-400 hover:shadow-indigo-400/50 transition-all duration-300 p-8 rounded-2xl cursor-pointer text-center transform hover:scale-105"
        >
          <h2 className="text-2xl font-semibold mb-4 text-indigo-400">👨‍🏫 Faculty</h2>
          <p className="text-gray-400">
            Manage attendance, marks, and student performance.
          </p>
        </div>

        {/* Admin Card */}
        <div
          onClick={() => navigate("/admin/login")}
          className="bg-gray-800 border border-gray-700 hover:border-rose-400 hover:shadow-rose-400/50 transition-all duration-300 p-8 rounded-2xl cursor-pointer text-center transform hover:scale-105"
        >
          <h2 className="text-2xl font-semibold mb-4 text-rose-400">🧑‍💼 Admin</h2>
          <p className="text-gray-400">
            Control system access and manage users.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginOptions;
