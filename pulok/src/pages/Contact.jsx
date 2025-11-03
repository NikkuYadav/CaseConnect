import React, { useState } from "react";
import { axiosInstance } from "../utils/axiosInstance";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, User } from "lucide-react";
import { assets } from "../assets/assets";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    address: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const res = await axiosInstance.post("/info/create", formData);
      if (res.status === 201) {
        toast.success("Data submitted successfully");
        setFormData({
          name: "",
          title: "",
          email: "",
          phone: "",
          address: "",
          description: "",
        });
      }
    } catch (error) {
      console.error("Error submitting data:", error);
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      {/* Top Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full  h-[40vh] md:h-[60vh] overflow-hidden"
      >
        <img
          src={assets.ContactImage}
          alt="Contact Us"
          className="w-full h-full object-cover transform hover:scale-105 transition duration-700 ease-in-out"
        />
      </motion.div>

      {/* Contact Form Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto -mt-36 mb-10 bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg rounded-2xl shadow-xl p-8 relative z-10"
      >
        <h1 className="text-3xl font-extrabold text-center mb-3 text-gray-900 dark:text-white">
          Get In Touch
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-6">
          Have a question? Fill out the form below and we’ll get back to you as
          soon as possible.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* First 4 fields in 2x2 grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: "name",
                placeholder: "Your Name",
                icon: <User size={18} />,
              },
              {
                name: "title",
                placeholder: "Inquiry Title",
                icon: <User size={18} />,
              },
              {
                name: "email",
                placeholder: "Your Email",
                icon: <Mail size={18} />,
              },
              {
                name: "phone",
                placeholder: "Phone Number",
                icon: <Phone size={18} />,
              },
            ].map((field, idx) => (
              <div key={idx} className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  {field.icon}
                </span>
                <input
                  type={
                    field.name === "email"
                      ? "email"
                      : field.name === "phone"
                      ? "tel"
                      : "text"
                  }
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-gray-100"
                  required
                />
              </div>
            ))}
          </div>

          {/* Address field (full width) */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              <MapPin size={18} />
            </span>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Your Address"
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-gray-100"
              required
            />
          </div>

          {/* Description */}
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Write your message..."
            className="w-full h-28 p-3 rounded-lg border border-gray-300 dark:border-gray-700 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-gray-100"
            required
          ></textarea>

          {/* Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`w-full py-3 text-white text-lg font-semibold rounded-lg shadow-lg transition duration-300 ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting ? "Submitting..." : "Send Message"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default Contact;
