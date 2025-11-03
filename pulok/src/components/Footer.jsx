import React from "react";
import { Link } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { FaInstagram, FaFacebook, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { GoLaw } from "react-icons/go";

export default function Footer() {
  return (
    <footer id="footer" className="bg-gradient-to-r from-gray-950 via-black to-gray-950 text-white">
      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

        {/* Logo & About */}
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-600 to-yellow-400 shadow-md">
              <GoLaw className="text-2xl text-white" />
            </div>
            <h2 className="text-lg sm:text-xl font-serif font-bold tracking-wide">
              Rai & Rai Legal Associates
            </h2>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-sm">
            Delivering trusted legal counsel with integrity, precision, and professionalism.
          </p>

          {/* Email */}
          <div className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors break-all">
            <MdEmail className="text-lg" />
            <a href="mailto:pulokrai12233@gmail.com" className="text-sm">
              pulokrai12233@gmail.com
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="sm:ml-6">
          <h3 className="text-lg font-semibold mb-5 border-b border-gray-700 pb-2 inline-block">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/about" className="hover:text-yellow-400 transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/practices" className="hover:text-yellow-400 transition-colors">
                Practices
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-yellow-400 transition-colors">
                News
              </Link>
            </li>
            <li>
              <Link to="/our-team" className="hover:text-yellow-400 transition-colors">
                Our Team
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-400 transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="sm:ml-6">
          <h3 className="text-lg font-semibold mb-5 border-b border-gray-700 pb-2 inline-block">
            Follow Us
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Instagram */}
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-white border-2 border-pink-500 rounded-full px-3 py-1 shadow-lg hover:scale-105 transition-transform"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600">
                  <FaInstagram className="text-white text-2xl" />
                </div>
                <span className="ml-2 text-pink-600 font-bold">@raiandrai</span>
              </a>
            </li>

            {/* Facebook */}
            <li>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-white border-2 border-blue-500 rounded-full px-3 py-1 shadow-lg hover:scale-105 transition-transform"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-500">
                  <FaFacebook className="text-white text-2xl" />
                </div>
                <span className="ml-2 text-blue-600 font-bold">Facebook</span>
              </a>
            </li>

            {/* WhatsApp */}
            <li>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-white border-2 border-green-500 rounded-full px-3 py-1 shadow-lg hover:scale-105 transition-transform"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-green-500">
                  <FaWhatsapp className="text-white text-2xl" />
                </div>
                <span className="ml-2 text-green-600 font-bold">9862829292</span>
              </a>
            </li>

            {/* LinkedIn */}
            <li>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-white border-2 border-blue-400 rounded-full px-3 py-1 shadow-lg hover:scale-105 transition-transform"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-400">
                  <FaLinkedin className="text-white text-2xl" />
                </div>
                <span className="ml-2 text-blue-500 font-bold">LinkedIn</span>
              </a>
            </li>

          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/80 text-gray-400 text-center py-4 text-xs sm:text-sm border-t border-gray-800 px-4">
        © {new Date().getFullYear()}{" "}
        <span className="text-white font-medium">Rai & Rai Legal Associates</span>.
        All Rights Reserved.
      </div>
    </footer>
  );
}
