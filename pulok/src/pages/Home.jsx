import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import ManagingPartner from "./Home/ManagingPartner";

const Home = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] sm:min-h-[90vh] flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${assets.Law})`,
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Hero Content + Featured Box */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
          
          {/* Left Side - Text */}
          <div className="text-center md:text-left text-white max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
              Rai & Rai Legal Associates
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Providing trusted legal solutions with integrity, precision, and professionalism. 
              We stand by our clients, guiding them through every legal challenge with 
              expertise and care.
            </p>
            <Link
              to="/contact"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-colors inline-block"
            >
              Book a Consultation
            </Link>
          </div>

          {/* Right Side - Featured Practice Box */}
          <div className="relative bg-[#0B132B] text-white w-full sm:max-w-sm p-6 sm:p-8 rounded-md shadow-xl">
            <h3 className="text-xs sm:text-sm font-semibold text-yellow-500 mb-2 tracking-wide uppercase">
              Featured Practice
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
              We cater to clients across industries including Pharmaceutical,
              Automotive, Telecom, Energy, Chemicals, and more. 
              Our firm stands at the forefront of legal reforms and has
              received numerous awards and accolades.
            </p>
            <Link
              to="/practices"
              className="text-sm sm:text-base font-semibold tracking-wide border-b border-gray-400 hover:text-yellow-400 transition-colors"
            >
              PATENTS →
            </Link>

            {/* Bottom Pointer */}
            <div className="absolute -bottom-5 left-0 w-0 h-0 border-t-[20px] border-t-[#0B132B] border-l-[20px] border-l-transparent"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
        
        {/* Image */}
        <div className="flex justify-center">
          <img
            src={assets.AboutImage}
            alt="Law Office"
            className="rounded-xl shadow-lg w-full max-w-md md:max-w-full object-cover"
          />
        </div>

        {/* About Text */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-6">
            About Us
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
            At <strong>Rai & Rai Legal Associates</strong>, we specialize in diverse areas of law, 
            including corporate advisory, litigation, family law, property disputes, 
            and more. Our mission is to offer our clients practical, efficient, and 
            personalized legal services.
          </p>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
            With years of dedicated practice, our team combines deep legal knowledge 
            with an unwavering commitment to justice and fairness. 
          </p>
          <Link
            to="/about"
            className="inline-block bg-black hover:bg-gray-800 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-colors"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Managing Partner Section */}
      <ManagingPartner />
    </div>
  );
};

export default Home;
