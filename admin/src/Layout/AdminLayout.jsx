// src/Layout/AdminLayout.jsx
import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <Navbar />

        {/* Routed Pages Render Here */}
        <main className="flex-1 overflow-y-auto mt-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
