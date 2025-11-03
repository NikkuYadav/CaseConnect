import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom"; // 👈 import useLocation
import { GoLaw } from "react-icons/go";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // 👈 get current path

  const navLinks = [
    { name: "About Us", path: "/about" },
    { name: "Specialises In", path: "/practices" },
    { name: "News", path: "/news" },
    { name: "Our Team", path: "/our-team" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 w-full z-50 bg-gradient-to-r from-gray-900/90 via-black/90 to-gray-900/90 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo & Branding */}
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-600 to-yellow-400 shadow-lg"
          >
            <GoLaw className="text-3xl text-white" />
          </motion.div>
          <Link
            to="/"
            className="text-2xl md:text-3xl font-serif font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent tracking-wide"
          >
            Rai & Rai
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-lg font-medium">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <motion.div key={link.name} whileHover={{ scale: 1.05 }}>
                <Link
                  to={link.path}
                  className={`relative transition-colors ${
                    isActive
                      ? "text-yellow-400 font-semibold"
                      : "text-gray-200 hover:text-yellow-400"
                  }`}
                >
                  {link.name}
                  {/* underline animation */}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-yellow-400 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-3xl focus:outline-none"
          onClick={() => setIsOpen(true)}
        >
          <FiMenu />
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="fixed top-0 right-0 h-full w-full 
             bg-gradient-to-b from-gray-950 to-gray-900 
             bg-opacity-95 backdrop-blur-xl shadow-2xl md:hidden z-40"
          >
            {/* Drawer Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-white/10">
              <h2 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Menu
              </h2>
              <button
                className="text-3xl text-gray-200 hover:text-yellow-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <FiX />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex flex-col items-center gap-6 bg-gradient-to-b from-gray-950 to-gray-900 bg-opacity-95 backdrop-blur-xl shadow-2xl p-8 text-lg font-medium">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`transition-colors ${
                      isActive
                        ? "text-yellow-400 font-semibold"
                        : "text-gray-100 hover:text-yellow-400"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
