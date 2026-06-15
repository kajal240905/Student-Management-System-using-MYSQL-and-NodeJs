import React, { useState } from "react";
import axios from "axios";

const EnterAttendance = () => {
  const [courseId, setCourseId] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  // Fetch attendance for one course
  const fetchAttendance = async () => {
    if (!courseId) return alert("Please enter Course ID");
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:3000/faculty/getAttendanceCourse",
        { course_id: courseId },
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Count "Present" per student
      const grouped = {};
      res.data.forEach((a) => {
        if (!grouped[a.roll_no]) {
          grouped[a.roll_no] = {
            roll_no: a.roll_no,
            student_name: a.student_name,
            total_present: 0,
          };
        }
        if (a.status === "Present") grouped[a.roll_no].total_present += 1;
      });

      setStudents(Object.values(grouped));
    } catch (err) {
      console.error(err);
      alert("Error fetching attendance data");
    } finally {
      setLoading(false);
    }
  };

  // Handle + / - clicks
  const handleUpdate = (roll_no, delta) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.roll_no === roll_no
          ? { ...s, total_present: Math.max(0, s.total_present + delta) }
          : s
      )
    );
  };

  // Save updates
  const handleSubmit = async () => {
    try {
      const today = new Date().toISOString().split("T")[0]; // dummy date
      const attendance = students.flatMap((s) =>
        Array.from({ length: s.total_present }, () => ({
          roll_no: s.roll_no,
          status: "Present",
        }))
      );

      const res = await axios.post(
        "http://localhost:3000/faculty/enterAttendance",
        {
          course_id: courseId,
          attendance_date: today,
          attendance,
        },
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(
        `✅ Attendance updated successfully!\nInserted: ${res.data.insertedCount}\nSkipped: ${res.data.skipped.length}`
      );
    } catch (err) {
      console.error(err);
      alert("Error saving attendance");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-4xl bg-slate-800 shadow-lg rounded-2xl p-6 border border-slate-700">
        <h2 className="text-2xl font-semibold text-center text-cyan-400 mb-6">
          📘 Enter Attendance
        </h2>

        {/* Input Section */}
        <div className="flex justify-center gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter Course ID"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <button
            onClick={fetchAttendance}
            className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium transition"
          >
            Load Students
          </button>
        </div>

        {/* Loading / No Data */}
        {loading ? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : students.length === 0 ? (
          <p className="text-center text-gray-400">
            No students found. Please load a course.
          </p>
        ) : (
          <>
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm md:text-base">
                <thead>
                  <tr className="bg-slate-700 text-cyan-300">
                    <th className="p-3 text-left">Roll No</th>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-center">Classes Attended</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, index) => (
                    <tr
                      key={s.roll_no}
                      className={`${
                        index % 2 === 0 ? "bg-slate-800" : "bg-slate-900"
                      } hover:bg-slate-700 transition`}
                    >
                      <td className="p-3">{s.roll_no}</td>
                      <td className="p-3">{s.student_name}</td>
                      <td className="p-3 text-center font-medium text-cyan-400">
                        {s.total_present}
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleUpdate(s.roll_no, +1)}
                          className="px-3 py-1 bg-green-500 hover:bg-green-400 text-white font-bold rounded-full mx-1 transition"
                        >
                          +
                        </button>
                        <button
                          onClick={() => handleUpdate(s.roll_no, -1)}
                          className="px-3 py-1 bg-red-500 hover:bg-red-400 text-white font-bold rounded-full mx-1 transition"
                        >
                          −
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full mt-6 py-2 bg-emerald-500 hover:bg-emerald-400 rounded-lg font-semibold transition"
            >
              Save Attendance
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default EnterAttendance;
