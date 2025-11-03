import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { motion } from "framer-motion";
import { MdSecurity } from "react-icons/md";

const ManagingPartner = () => {
  return (
    <section className="relative w-full bg-gray-50 overflow-hidden">
      <div className="grid md:grid-cols-2 w-full">
        
        {/* Left Side - Text Content */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-[#0B132B] text-white p-10 md:p-20 relative flex flex-col justify-center"
        >
          <h4 className="text-sm font-semibold text-yellow-500 tracking-[0.2em] mb-4 uppercase">
            <MdSecurity className="inline-block mr-2" />
            Managing Partner
          </h4>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            <span className="text-yellow-400">Pulok</span> Rai
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8 text-lg max-w-xl">
            Managing Partner & Head of Litigation. Recipient of the{" "}
            <strong>AIPPI Award of Merit</strong>, INTA's President's Award, 
            recognized as the <em>“Most Innovative Lawyer”</em> by Financial Times 
            and the first Indian to be inducted in the IAM IP Hall of Fame.
            <br /><br />
            With over <strong>43 years of practice</strong>, he has appeared in more 
            than <strong>3,000 cases</strong> and successfully resolved many hundreds.
          </p>
          <Link
            to="/bio"
            className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300"
          >
            View Bio →
          </Link>

          {/* Curved Divider (Left side edge) */}
          <div className="hidden md:block absolute top-0 right-0 h-full w-24 bg-gray-50 rounded-l-[100px]"></div>
        </motion.div>

        {/* Right Side - Full Background Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative h-[600px] md:h-auto w-full overflow-hidden"
        >
          {/* Background Image */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${assets.PartnerImage})` }}
            animate={{
              backgroundPositionY: ["0%", "5%", "0%"], // subtle floating effect
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          ></motion.div>

          {/* Curved Divider (Right side edge) */}
          <div className="hidden md:block absolute top-0 left-0 h-full w-24 bg-[#0B132B] rounded-r-[100px]"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default ManagingPartner;
