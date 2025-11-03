import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DisclaimerModal from "./modals/DisclaimerModal";
import Loader from "./components/Loader";

import Home from "./pages/Home";
import About from "./pages/About";
import Practices from "./pages/Practices";
import News from "./pages/News";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import FloatingButtons from "./components/FloatingButtons";

function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); // ⏳ smoother timing than 1000ms
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
      {loading && <Loader />}

      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
      <FloatingButtons/>

      {/* Global Modals */}
      <DisclaimerModal />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/practices" element={<Practices />} />
          <Route path="/news" element={<News />} />
          <Route path="/our-team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
