// src/components/Sidebar.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaBars,
  FaSignOutAlt,
  FaTachometerAlt,
  FaUsers,
  FaChartBar,
} from "react-icons/fa";
import { FiInfo } from "react-icons/fi";

const Sidebar = ({ setToken }) => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/" },
    { name: "Team", icon: <FaUsers />, path: "/team-member" },
    { name: "Articles", icon: <FaChartBar />, path: "/articles" },
    { name: "Info", icon: <FiInfo />, path: "/info" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken?.(null);
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-16"
      } bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 flex flex-col`}
    >
      {/* Logo + Toggle */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <h1 className={`${isOpen ? "block" : "hidden"} text-xl font-bold`}>
          Admin
        </h1>
        <button className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <FaBars className="text-lg" />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-4 space-y-2">
        {navLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center ${
                isOpen ? "gap-3 justify-start" : "justify-center"
              } p-3 rounded-lg transition text-lg ${
                isActive
                  ? "bg-gray-700 text-yellow-400 border-l-4 border-yellow-400"
                  : "hover:bg-gray-700"
              }`
            }
          >
            <span className="text-xl">{link.icon}</span>
            <span className={`${isOpen ? "block" : "hidden"}`}>
              {link.name}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className={`${isOpen ? "p-4" : "p-0"} border-t border-gray-700`}>
        <button
          onClick={handleLogout}
          className={`flex items-center cursor-pointer ${
            isOpen ? "gap-3 justify-start" : "justify-center"
          } w-full md:p-3 rounded-lg hover:bg-red-600 transition text-lg`}
        >
          <FaSignOutAlt className="text-xl" />
          <span className={`${isOpen ? "block" : "hidden"}`}>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
