// src/components/Navbar.jsx
import React from "react";
import { FaUser, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Navbar = ({ setToken }) => {
  const navigate = useNavigate();

  // Get user details from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const userName = user?.name || user?.fullName || "Admin User";

  const handleLogout = () => {
    // Clear storage
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Reset token in parent state if available
    setToken?.(null);

    // Show toast
    toast.success("Logged out successfully");

    // Redirect to login
    navigate("/login");
  };

  return (
    <header className="flex justify-between items-center bg-white shadow-lg px-6 py-3">
      <h2 className="text-xl font-semibold">Admin Panel</h2>

      <div className="flex items-center gap-4">
        {/* User Info */}
        <div className="flex items-center gap-2">
          <FaUser className="text-gray-600" />
          <span className="font-medium">{userName}</span>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 hover:text-red-700 transition"
        >
          <FaSignOutAlt />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
