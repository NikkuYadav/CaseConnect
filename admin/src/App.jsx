import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { assets } from "./assets/assets";

import AdminLayout from "./Layout/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Articles from "./pages/Articles/Articles";
import TeamMember from "./pages/TeamMember/TeamMember";
import AddTeamMember from "./pages/TeamMember/AddTeamMember";
import Info from "./pages/Info/Info";
import AddArticle from "./pages/Articles/AddArticle";

const App = () => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  return (
    <div
      className="bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${assets.Background})` }}
    >
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/login" element={<Login setToken={setToken} />} />

        <Route
          element={
            <ProtectedRoute token={token}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/team-member" element={<TeamMember />} />
          <Route path="/team-member/add" element={<AddTeamMember />} />
          <Route
            path="/team-member/edit/:id"
            element={<AddTeamMember />}
          />{" "}
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/add" element={<AddArticle />} />
          <Route path="/info" element={<Info />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
