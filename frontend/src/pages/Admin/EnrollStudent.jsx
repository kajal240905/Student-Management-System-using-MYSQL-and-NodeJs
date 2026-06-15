import React, { useState } from "react";
import axios from "axios";

const EnrollStudent = () => {
  const [rollNo, setRollNo] = useState("");
  const [courseId, setCourseId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!rollNo || !courseId) {
      setError("Please fill in all fields");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/admin/enrollStudent",
        { roll_no: rollNo, course_id: courseId },
        { withCredentials: true }
      );
      setMessage(res.data);
      setRollNo("");
      setCourseId("");
    } catch (err) {
      if (err.response) {
        setError(err.response.data);
      } else {
        setError("Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-black flex items-center justify-center px-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl w-full max-w-md p-8 text-white">
        <h1 className="text-3xl font-bold text-center mb-6 text-emerald-400">
          🎓 Enroll Student
        </h1>
        <p className="text-center text-gray-300 mb-6">
          Enter the student's Roll Number and Course ID to enroll them.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-1">Roll Number</label>
            <input
              type="text"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              placeholder="Enter Roll Number"
              className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Course ID</label>
            <input
              type="text"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              placeholder="Enter Course ID"
              className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 rounded-xl transition duration-300 hover:scale-105"
          >
            Enroll Student
          </button>
        </form>

        {message && (
          <p className="text-green-400 text-center mt-4 font-semibold">{message}</p>
        )}
        {error && (
          <p className="text-red-400 text-center mt-4 font-semibold">{error}</p>
        )}
      </div>
    </div>
  );
};

export default EnrollStudent;
