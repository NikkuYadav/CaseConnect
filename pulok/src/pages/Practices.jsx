import React from "react";
import { motion } from "framer-motion";
import { FaBalanceScale, FaBuilding, FaUserShield, FaRegHandshake, FaGlobe, FaGavel } from "react-icons/fa";

const specializations = [
  {
    title: "Corporate Law",
    description: "Advising businesses on compliance, transactions, and governance.",
    icon: <FaBuilding className="text-indigo-600 text-4xl" />,
  },
  {
    title: "Litigation & Dispute Resolution",
    description: "Representing clients in courts, arbitration, and negotiations.",
    icon: <FaGavel className="text-indigo-600 text-4xl" />,
  },
  {
    title: "Intellectual Property",
    description: "Protecting innovations, trademarks, and creative rights.",
    icon: <FaUserShield className="text-indigo-600 text-4xl" />,
  },
  {
    title: "International Law",
    description: "Handling cross-border disputes, treaties, and foreign investments.",
    icon: <FaGlobe className="text-indigo-600 text-4xl" />,
  },
  {
    title: "Employment & Labor Law",
    description: "Advising employers and employees on workplace legal issues.",
    icon: <FaBalanceScale className="text-indigo-600 text-4xl" />,
  },
  {
    title: "Mergers & Acquisitions",
    description: "Guiding clients through strategic partnerships and buyouts.",
    icon: <FaRegHandshake className="text-indigo-600 text-4xl" />,
  },
];

const Practices = () => {
  return (
    <div className="bg-gray-50 py-16 px-6 md:px-12 lg:px-20">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Our <span className="text-indigo-600">Specializations</span>
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          We provide a wide range of legal services with deep expertise in
          diverse practice areas, ensuring our clients receive the best
          representation and advice.
        </p>
      </motion.div>

      {/* Grid of Specializations */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {specializations.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition duration-300 text-center"
          >
            <div className="flex justify-center mb-6">{item.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Practices;
