import React, { useEffect, useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaArrowUp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const FloatingButtons = () => {
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const footer = document.getElementById("footer");
    if (footer) observer.observe(footer);

    return () => {
      if (footer) observer.unobserve(footer);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const buttonClasses =
    "relative w-12 h-12 flex items-center justify-center rounded-full shadow-lg text-white transition transform hover:scale-110";

  return (
    <div
      className={`fixed bottom-10 right-5 flex flex-col gap-3 z-50 transition-opacity ${
        isFooterVisible ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Phone Button */}
      <a
        href="tel:8983801636"
        className={`${buttonClasses} bg-gradient-to-tr from-blue-600 to-indigo-700`}
      >
        <FaPhoneAlt className="text-xl" />
        <span className="absolute right-14 bg-gray-900 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition">
          Call Us
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918883801636?text=Hello%21%20I%27ve%20contacted%20you%20through%20Rai%20%26%20Rai%20website."
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonClasses} bg-green-500`}
      >
        <FaWhatsapp className="text-xl" />
      </a>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className={`${buttonClasses} bg-gradient-to-tr from-gray-700 to-black`}
          >
            <FaArrowUp className="text-xl" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingButtons;
