import React, { useEffect, useState } from "react";
import disclaimerData from "../data/disclaimerData";
import { motion, AnimatePresence } from "framer-motion";

export default function DisclaimerModal() {
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("disclaimerAccepted");
    if (!accepted) {
      setShowDisclaimer(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("disclaimerAccepted", "true");
    setShowDisclaimer(false);
  };

  return (
    <AnimatePresence>
      {showDisclaimer && (
        <motion.div
          className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-center justify-center z-50 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Modal */}
          <motion.div
            className="bg-white/20 backdrop-blur-xl border border-white/30 
                       shadow-2xl rounded-2xl max-w-2xl w-full 
                       flex flex-col max-h-[75vh] overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Sticky Title */}
            <div className="sticky top-0 bg-transparent backdrop-blur-xl z-10 p-6 md:p-5 border-b border-white/30">
              <h2 className="text-2xl md:text-3xl font-bold text-center text-white drop-shadow-md">
                {disclaimerData.title}
              </h2>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 md:px-8 py-4 space-y-4 text-sm md:text-base text-white/90 leading-relaxed">
              {disclaimerData.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
              <p className="font-semibold mt-4">
                {disclaimerData.firmName} <br />
                {disclaimerData.address}
              </p>
            </div>

            {/* Action Button */}
            <div className="p-6 text-center border-t border-white/30">
              <button
                onClick={handleAccept}
                className="bg-blue-600/80 hover:bg-blue-700/90 
                           text-white px-8 py-2.5 rounded-xl 
                           font-semibold shadow-md 
                           transition-all duration-200"
              >
                Accept & Continue
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
