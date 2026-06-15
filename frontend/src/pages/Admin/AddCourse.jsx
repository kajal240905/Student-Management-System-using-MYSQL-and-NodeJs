import React, { useState } from "react";
import axios from "axios";

const AddCourse = () => {
  const [formData, setFormData] = useState({
    course_id: "",
    c_name: "",
    faculty_id: "",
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
        "http://localhost:3000/admin/addCourse",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );

      alert("Course added successfully!");
      setFormData({
        course_id: "",
        c_name: "",
        faculty_id: "",
        subject_id: "",
      });
      console.log(res.data);
    } catch (error) {
      console.error("Error adding course:", error);
      alert(error.response?.data || "Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black flex items-center justify-center px-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl w-full max-w-md p-8 text-white">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-400">
          Add New Course
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="course_id"
            placeholder="Course ID"
            value={formData.course_id}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="text"
            name="c_name"
            placeholder="Course Name"
            value={formData.c_name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="text"
            name="subject_id"
            placeholder="Subject ID"
            value={formData.subject_id}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="text"
            name="faculty_id"
            placeholder="Faculty ID"
            value={formData.faculty_id}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105"
          >
            Add Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCourse;
