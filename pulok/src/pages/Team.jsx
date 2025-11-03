import React, { useEffect, useState } from "react";
import { axiosInstance } from "../utils/axiosInstance";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

export default function Team() {
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const response = await axiosInstance.get("/team-member/get-all");
        console.log(response.data);
        setTeamMembers(response.data.data);
      } catch (error) {
        console.error("Error fetching team members:", error);
        toast.error("❌ Failed to fetch team members");
      }
    };

    fetchTeamMembers();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Heading */}
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-center mb-8 text-gray-900 dark:text-gray-100"
      >
        Meet Our <span className="text-blue-600">Amazing Team</span>
      </motion.h1>

      {/* Team Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member._id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="relative group overflow-hidden rounded-2xl shadow-lg"
          >
            {/* Team Image */}
            <img
              src={member.profileimage}
              alt={member.name}
              className="w-full h-[420px] object-cover transform group-hover:scale-110 transition-all duration-700 ease-in-out"
            />

            {/* Glassmorphism Overlay - bottom name/title */}
            <div className="absolute bottom-0 left-0 w-full bg-white/20 dark:bg-black/30 backdrop-blur-md text-white text-center py-4">
              <h2 className="text-lg font-bold">{member.name}</h2>
              <p className="text-sm opacity-80">{member.title}</p>
            </div>

            {/* Hover Full Info */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center 
                           bg-gradient-to-b from-black/80 via-black/70 to-black/90
                           text-white px-6 opacity-0 group-hover:opacity-100 
                           transition-all duration-700 ease-in-out">
              <h2 className="text-2xl font-bold mb-2">{member.name}</h2>
              <p className="text-blue-400 font-medium">{member.title}</p>
              <p className="mt-2 text-sm">{member.phone}</p>
              <a
                href={`mailto:${member.email}`}
                className="mt-1 text-blue-400 hover:underline"
              >
                {member.email}
              </a>
              <p className="mt-3 text-gray-200 text-sm leading-relaxed">
                {member.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
