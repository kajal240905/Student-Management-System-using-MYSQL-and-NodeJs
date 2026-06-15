import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentProfile = () => {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3000/student/getStudentProfile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Failed to load profile. Please try again.");
      }
    };
    fetchProfile();
  }, []);

  if (error) return <div className="text-red-500">{error}</div>;
  if (!profile) return <div>Loading profile...</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md border border-gray-200">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Student Profile
        </h2>

        <div className="space-y-3">
          <div>
            <span className="font-semibold text-gray-700">Name:</span>{" "}
            {profile.s_name}
          </div>
          <div>
            <span className="font-semibold text-gray-700">Roll No:</span>{" "}
            {profile.roll_no}
          </div>
          <div>
            <span className="font-semibold text-gray-700">Email:</span>{" "}
            {profile.email}
          </div>
          <div>
            <span className="font-semibold text-gray-700">Department:</span>{" "}
            {profile.department}
          </div>
          <div>
            <span className="font-semibold text-gray-700">Age:</span>{" "}
            {profile.age}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
