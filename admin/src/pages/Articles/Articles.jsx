import React, { useEffect, useState } from "react";
import { FiMoreVertical, FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import EditArticleModal from "./EditArticleModal";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../../utils/axiosInstance";

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [menuOpen, setMenuOpen] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(
        `/article/getAll?page=${page}&limit=5&search=${search}`
      );
      setArticles(res.data.data);
      setTotalPages(res.data.totalPages || 1);
    } catch (error) {
      console.error("Error fetching articles:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchArticles();
  }, [page, search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this article?"))
      return;

    try {
      await axiosInstance.delete(`/article/delete/${id}`);
      setArticles(articles.filter((a) => a._id !== id));
    } catch (error) {
      console.error("Error deleting article:", error);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="px-4 py-3 shadow sticky top-0 bg-white z-10 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
        <h2 className="font-semibold text-lg sm:text-xl">Articles</h2>
        <button
          onClick={() => navigate("/articles/add")}
          className="flex items-center justify-center gap-2 bg-black text-white px-3 py-2 rounded shadow hover:bg-gray-700 text-sm sm:text-base"
        >
          <FiPlus /> Add Article
        </button>
      </div>

      <div className="p-4">
        <input
          type="text"
          placeholder="Search articles..."
          className="border px-3 py-2 rounded w-full sm:w-2/3 md:w-1/2 lg:w-1/3 text-sm sm:text-base"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      <div className="flex-1 p-4">
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : articles.length === 0 ? (
          <p className="text-center">No articles found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.map((article) => (
              <div
                key={article._id}
                className="relative p-3 sm:p-4 border rounded-lg shadow-sm bg-white flex flex-col"
              >
                {article.images?.length > 0 && (
                  <img
                    src={article.images[0]}
                    alt="thumbnail"
                    className="h-36 sm:h-40 w-full object-cover rounded mb-3"
                  />
                )}

                <h3 className="text-base sm:text-lg font-semibold line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2">
                  {article.subheading}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  By {article.author?.name || "Unknown"}
                </p>

                <div className="absolute top-3 right-3">
                  <button
                    onClick={() =>
                      setMenuOpen(menuOpen === article._id ? null : article._id)
                    }
                    className="p-2 hover:bg-gray-100 rounded-full"
                  >
                    <FiMoreVertical />
                  </button>
                  {menuOpen === article._id && (
                    <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-md z-10">
                      <button
                        className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100"
                        onClick={() => {
                          setSelectedArticle(article);
                          setMenuOpen(null);
                        }}
                      >
                        <FiEdit /> Edit
                      </button>
                      <button
                        className="flex items-center gap-2 w-full px-4 py-2 text-red-600 hover:bg-gray-100"
                        onClick={() => handleDelete(article._id)}
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-center items-center gap-2 sm:gap-3 mt-4 mb-6 px-4 text-sm sm:text-base">
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
          className="px-3 py-1 sm:px-4 sm:py-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((prev) => prev + 1)}
          className="px-3 py-1 sm:px-4 sm:py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {selectedArticle && (
        <EditArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          onUpdated={() => {
            fetchArticles();
          }}
        />
      )}
    </div>
  );
};

export default Articles;
