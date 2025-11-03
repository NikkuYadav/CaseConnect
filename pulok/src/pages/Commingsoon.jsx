// src/pages/ComingSoon.jsx
import React from "react";

export default function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white text-center px-4">
      <h1 className="text-5xl font-bold mb-4">🚧 Coming Soon 🚧</h1>
      <p className="text-lg text-gray-300 mb-6">
        Our website is currently under construction. Stay tuned for updates!
      </p>
      <img
        src="/com.jpg" // Add your own image in public folder
        alt="Coming Soon"
        className="w-72 h-72 object-contain"
      />
    </div>
  );
}
