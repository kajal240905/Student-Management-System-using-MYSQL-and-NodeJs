import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentAttendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Unauthorized: Please login first.");
          setLoading(false);
          return;
        }

        const res = await axios.get(
          "http://localhost:3000/student/getAttendance",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setAttendance(res.data.attendance || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching attendance:", err);
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to fetch attendance."
        );
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-600">
        Loading attendance...
      </div>
    );

  // ✅ Count total present days
  const totalPresent = attendance.filter((r) => r.status === "Present").length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-2xl font-semibold text-blue-600 mb-4">
        Your Attendance
      </h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* ✅ Show total present count */}
      <p className="mb-4 text-lg font-medium text-green-600">
        Total Present Days: {totalPresent}
      </p>

      {attendance.length > 0 ? (
        <table className="table-auto border-collapse bg-white shadow-md rounded-2xl overflow-hidden w-3/4">
          <thead className="bg-blue-100 text-gray-700">
            <tr>
              <th className="px-6 py-3 text-left">📘 Course</th>
              <th className="px-6 py-3 text-left">📅 Date</th>
              <th className="px-6 py-3 text-left">✅ Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record, index) => (
              <tr
                key={index}
                className="border-b hover:bg-blue-50 transition-colors"
              >
                <td className="px-6 py-3">{record.course_name}</td>
                <td className="px-6 py-3">
                  {new Date(record.attendance_date).toLocaleDateString()}
                </td>
                <td
                  className={`px-6 py-3 font-semibold ${
                    record.status === "Present"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {record.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">No attendance records found.</p>
      )}
    </div>
  );
};

export default StudentAttendance;
