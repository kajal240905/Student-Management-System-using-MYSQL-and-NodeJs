import { useNavigate } from "react-router-dom";

function FacultyDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // 🧹 Clear JWT
    navigate("/faculty/login"); // 🔁 Redirect to login page
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex flex-col items-center p-10 relative">
      {/* 🔘 Logout button (top-right) */}
      <button
        onClick={handleLogout}
        className="absolute top-6 right-8 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition"
      >
        Logout
      </button>

      <h1 className="text-4xl font-bold mb-10 text-blue-400">Faculty Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        <button
          onClick={() => navigate("/faculty/profile")}
          className="p-6 bg-blue-700 rounded-xl hover:bg-blue-800 transition"
        >
          View Profile
        </button>

        <button
          onClick={() => navigate("/faculty/enterMarks")}
          className="p-6 bg-green-700 rounded-xl hover:bg-green-800 transition"
        >
          Enter Marks
        </button>

        <button
          onClick={() => navigate("/faculty/enterAttendance")}
          className="p-6 bg-yellow-700 rounded-xl hover:bg-yellow-800 transition"
        >
          Enter Attendance
        </button>
      </div>
    </div>
  );
}

export default FacultyDashboard;
