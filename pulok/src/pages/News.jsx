import React, { useEffect, useState } from "react";
import { axiosInstance } from "../utils/axiosInstance";
import { motion, AnimatePresence } from "framer-motion";

const News = () => {
  const [articles, setArticles] = useState([]);
  const [mainArticle, setMainArticle] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false); // For Read More toggle

  useEffect(() => {
    if (mainArticle?.images?.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) =>
          prevIndex === mainArticle.images.length - 1 ? 0 : prevIndex + 1
        );
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [mainArticle]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axiosInstance.get("/article/getAll");
        setArticles(response.data.data);
        setMainArticle(response.data.data[0]);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };

    fetchArticles();
  }, []);

  if (!articles.length) {
    return <p className="text-center mt-10 text-gray-500">No articles found.</p>;
  }

  const recentArticles = articles.filter((a) => a._id !== mainArticle._id);

  const handleArticleClick = (clickedArticle) => {
    if (!mainArticle) return;

    const updatedArticles = articles.map((article) => {
      if (article._id === clickedArticle._id) return mainArticle;
      if (article._id === mainArticle._id) return clickedArticle;
      return article;
    });

    setArticles(updatedArticles);
    setMainArticle(clickedArticle);
    setCurrentIndex(0);
    setExpanded(false); // reset read more on change
  };

  // Helper to trim content
  const getTrimmedContent = (text, limit = 600) => {
    if (!text) return "";
    if (text.length <= limit || expanded) return text;
    return text.substring(0, limit) + "...";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-5 pb-10">
      {/* Title */}
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-3xl font-extrabold mb-8 text-center md:text-left 
                   text-gray-900 dark:text-gray-100"
      >
        News & Articles
      </motion.h1>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Main article */}
        <div className="lg:col-span-2">
          {mainArticle && (
            <motion.div
              key={mainArticle._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-gray-900 shadow-lg rounded-xl overflow-hidden
                         transition-colors duration-500"
            >
              {/* Image Carousel */}
              <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={mainArticle.images[currentIndex]}
                    src={mainArticle.images[currentIndex]}
                    alt={mainArticle.title}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  />
                </AnimatePresence>

                {/* Dots */}
                {mainArticle.images?.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {mainArticle.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                          index === currentIndex
                            ? "bg-blue-600 scale-110"
                            : "bg-gray-400 hover:bg-gray-500"
                        }`}
                      ></button>
                    ))}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {mainArticle.title}
                </h2>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  {mainArticle.subheading}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Author: {mainArticle.author?.name || "Unknown"}
                </p>

                {/* Article content with Read More */}
                <p className="mt-4 text-gray-700 dark:text-gray-200 leading-relaxed">
                  {getTrimmedContent(mainArticle.content)}
                </p>
                {mainArticle.content?.length > 200 && (
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="mt-2 text-blue-600 hover:underline font-medium"
                  >
                    {expanded ? "Read Less" : "Read More"}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* Recent Articles */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            Recent Articles
          </h3>
          <div className="space-y-4">
            {recentArticles.map((article) => (
              <motion.div
                key={article._id}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="flex items-center gap-3 cursor-pointer 
                           bg-white dark:bg-gray-800 shadow-md rounded-lg p-2 
                           hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                onClick={() => handleArticleClick(article)}
              >
                <img
                  src={article.images[0]}
                  alt={article.title}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div className="flex flex-col">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {article.title}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {article.author?.name || "Unknown"}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
