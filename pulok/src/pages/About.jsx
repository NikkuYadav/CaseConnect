import React from "react";
import aboutData from "../data/aboutData";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

export default function About() {
  return (
    <div className="bg-gray-50">
      {/* HERO IMAGE */}
      <section className="relative w-full h-[40vh] md:h-[60vh] overflow-hidden rounded-xl shadow-lg">
        <img
          src={assets.AboutSection}
          alt="About Us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 backdrop-blur-xs bg-opacity-50 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold text-white text-center px-4"
          >
            About Us
          </motion.h1>
        </div>
      </section>


      {/* CONTENT */}
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-3 gap-10">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wide text-yellow-600 mb-3">
              Firm Overview
            </h2>
            <p className="text-2xl md:text-3xl font-bold mb-6 leading-snug text-gray-900">
              Rai & Rai Legal Associates is a{" "}
              <span className="text-green-600">
                distinguished full-service law firm
              </span>{" "}
              providing end-to-end legal solutions across multiple practice
              areas.
            </p>
            <p className="text-gray-700 text-base leading-relaxed">
              {aboutData.overview}
            </p>
          </motion.div>

          {/* RIGHT COLUMN - PRACTICES */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-100 p-6 rounded-2xl shadow-md"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-yellow-600 mb-4">
              Our Practices
            </h3>
            <ul className="space-y-3">
              {aboutData.practiceAreas.map((area, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between border-b last:border-0 pb-2"
                >
                  <span className="text-gray-800">{area}</span>
                  <span className="text-gray-400">→</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ADDRESS */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-8 text-gray-600 italic text-center md:text-left"
        >
          {aboutData.address}
        </motion.p>

        {/* MISSION & VALUES */}
        <section className="mt-16">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-10">
            Mission & Values
          </h2>

          <div className="mb-10 max-w-3xl mx-auto text-center">
            <h3 className="text-lg font-semibold mb-2">Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              {aboutData.mission}
            </p>
          </div>

          {/* CORE VALUES */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {aboutData.coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-2xl shadow-lg relative hover:shadow-xl transition"
              >
                <div className="absolute top-6 left-6 w-2 h-5 bg-yellow-500 rounded-sm"></div>
                <h4 className="text-sm font-semibold uppercase tracking-wide mb-2 ml-4 text-yellow-400">
                  Core Value
                </h4>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
}
