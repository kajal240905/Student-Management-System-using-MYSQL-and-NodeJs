import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentMarks = () => {
  const [marks, setMarks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Unauthorized: Please login first.");
          setLoading(false);
          return;
        }

        const res = await axios.get("http://localhost:3000/student/getAllMarks", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = Array.isArray(res.data) ? res.data : [res.data];
        setMarks(data);
      } catch (err) {
        console.error("Error fetching marks:", err);
        setError("Failed to fetch marks. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMarks();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-600">
        Loading marks...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-2xl font-semibold text-green-600 mb-6">📘 Your Marks</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {marks.length > 0 ? (
        <div className="overflow-x-auto w-full max-w-md bg-white shadow-md rounded-2xl">
          <table className="min-w-full text-left border border-gray-200">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4">Marks</th>
              </tr>
            </thead>
            <tbody>
              {marks.map((mark, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 hover:bg-green-50 transition"
                >
                  <td className="py-3 px-4">{mark.course_name}</td>
                  <td className="py-3 px-4 text-green-700 font-semibold">
                    {mark.marks_obtain}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500">No marks available.</p>
      )}
    </div>
  );
};

export default StudentMarks;
