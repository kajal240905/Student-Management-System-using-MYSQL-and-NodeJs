import React, { useState } from "react";
import axios from "axios";

const EnterMarksAll = () => {
  const [courseId, setCourseId] = useState("");
  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  // ✅ Fetch all students for this course
  const handleFetchStudents = async () => {
    if (!courseId) return alert("Please enter Course ID");
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:3000/faculty/getMarksOfCourse",
        { course_id: courseId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // If no marks exist, set default 0
      const formatted = res.data.map((s) => ({
        ...s,
        marks_obtain: s.marks_obtain || 0,
      }));
      setStudents(formatted);
    } catch (err) {
      console.error("Error fetching:", err);
      alert(err.response?.data?.message || "Error fetching students");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Save updated marks for a single student
  const handleSave = async (index) => {
    const student = students[index];
    try {
      await axios.post(
        "http://localhost:3000/faculty/updateMarksForOne",
        {
          course_id: courseId,
          roll_no: student.roll_no,
          marks_obtain: student.marks_obtain,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(`✅ Marks updated for ${student.student_name}`);

      // Exit edit mode and keep updated value
      setEditIndex(null);
    } catch (err) {
      console.error("Error updating:", err);
      alert(err.response?.data?.message || "Failed to update marks");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-2xl font-semibold text-blue-600 mb-6">
        Enter / Edit Marks for a Course
      </h1>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter Course ID"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleFetchStudents}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Fetch Students
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : students.length > 0 ? (
        <table className="table-auto border-collapse bg-white shadow-md rounded-xl overflow-hidden w-3/4">
          <thead className="bg-blue-100 text-gray-700">
            <tr>
              <th className="px-6 py-3 text-left">Roll No</th>
              <th className="px-6 py-3 text-left">Student Name</th>
              <th className="px-6 py-3 text-left">Exam Type</th>
              <th className="px-6 py-3 text-left">Marks</th>
              <th className="px-6 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr
                key={index}
                className="border-b hover:bg-blue-50 transition-colors"
              >
                <td className="px-6 py-3">{student.roll_no}</td>
                <td className="px-6 py-3">{student.student_name}</td>
                <td className="px-6 py-3">{student.exam_type}</td>
                <td className="px-6 py-3">
                  {editIndex === index ? (
                    <input
                      type="number"
                      value={student.marks_obtain}
                      onChange={(e) => {
                        const updated = [...students];
                        updated[index].marks_obtain = e.target.value;
                        setStudents(updated);
                      }}
                      className="border border-gray-300 rounded px-2 py-1 w-20"
                    />
                  ) : (
                    student.marks_obtain
                  )}
                </td>
                <td className="px-6 py-3">
                  {editIndex === index ? (
                    <button
                      onClick={() => handleSave(index)}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => setEditIndex(index)}
                      className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">No students found. Fetch to view marks.</p>
      )}
    </div>
  );
};

export default EnterMarksAll;
