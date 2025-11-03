import { GoLaw } from "react-icons/go";
import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-gray-900 via-black to-gray-900 bg-opacity-95 z-50">
      {/* Animated Icon */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="p-6 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-700 shadow-2xl"
      >
        <GoLaw className="text-white text-7xl" />
      </motion.div>

      {/* Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
        className="mt-6 text-white text-lg font-serif tracking-wide text-center"
      >
        Loading Rai & Rai...
      </motion.p>
    </div>
  );
};

export default Loader;
