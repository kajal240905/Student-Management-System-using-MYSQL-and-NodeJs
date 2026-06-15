import React, { useEffect, useState } from "react";
import axios from "axios";

function FacultyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("Unauthorized. Please log in again.");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          "http://localhost:3000/faculty/getFacultyProfile",
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );

        setProfile(response.data);
      } catch (err) {
        console.error("Error fetching faculty profile:", err);
        setError(err.response?.data || "Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-blue-400 text-xl">
        Loading profile...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-400 text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-900 text-white flex justify-center items-center p-6">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md border border-blue-500/30">
        <h1 className="text-3xl font-bold text-blue-400 text-center mb-6">
          👨‍🏫 Faculty Profile
        </h1>
        <div className="space-y-4">
          <p>
            <span className="font-semibold text-gray-300">Name: </span>
            {profile.f_name}
          </p>
          <p>
            <span className="font-semibold text-gray-300">Email: </span>
            {profile.email_id}
          </p>
          <p>
            <span className="font-semibold text-gray-300">Faculty ID: </span>
            {profile.faculty_id}
          </p>
          <p>
            <span className="font-semibold text-gray-300">Subject ID: </span>
            {profile.subject_id}
          </p>
        </div>

        <button
          onClick={() => (window.location.href = "/faculty/dashboard")}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold transition-all duration-300"
        >
          🔙 Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default FacultyProfile;
