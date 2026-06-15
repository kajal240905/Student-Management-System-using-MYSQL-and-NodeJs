import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminProfile = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:3000/admin/getAdminProfile", {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });

        setAdmin(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching admin profile:", error);
        setLoading(false);
      }
    };

    fetchAdminProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-black flex items-center justify-center text-white text-xl">
        Loading profile...
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-black flex items-center justify-center text-red-400 text-xl">
        Failed to load admin profile 😢
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-black flex items-center justify-center px-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl w-full max-w-lg p-8 text-white">
        <h1 className="text-3xl font-bold text-center mb-6 text-emerald-400">
          👤 Admin Profile
        </h1>

        <div className="space-y-4 text-gray-300">
          <p>
            <span className="font-semibold text-emerald-400">Name:</span>{" "}
            {admin.name || "N/A"}
          </p>
          <p>
            <span className="font-semibold text-emerald-400">Email:</span>{" "}
            {admin.email}
          </p>
          <p>
            <span className="font-semibold text-emerald-400">Admin ID:</span>{" "}
            {admin.admin_id || "N/A"}
          </p>
          <p>
            <span className="font-semibold text-emerald-400">Role:</span>{" "}
            {admin.role || "Admin"}
          </p>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => (window.location.href = "/admin/dashboard")}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold transition-all hover:scale-105"
          >
            ⬅ Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
