import React, { useState, useEffect } from "react";
import { ImCross } from "react-icons/im";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../../utils/axiosInstance";

const AddArticle = () => {
  const [formData, setFormData] = useState({
    title: "",
    subheading: "",
    content: "",
    author: "",
    categories: "",
    tags: "",
    slug: "",
    status: "draft",
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);

  const navigate = useNavigate();

  const removeImage = (index) => {
    setImages((prevImages) => prevImages.filter((_, i) => i !== index));
  };


  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const res = await axiosInstance.get("/team-member/get-all");
        setTeamMembers(res.data.data);
      } catch (error) {
        console.error("Error fetching team members:", error);
      }
    };
    fetchTeamMembers();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      images.forEach((img) => data.append("images", img));

      await axiosInstance.post("/article/create", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/articles");
    } catch (error) {
      console.error("Error creating article:", error);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Article</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-indigo-200"
            required
          />
          <input
            type="text"
            name="subheading"
            value={formData.subheading}
            onChange={handleChange}
            placeholder="Subheading"
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-indigo-200"
            required
          />
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Content"
            rows="5"
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-indigo-200"
            required
          />

          <select
            name="author"
            value={formData.author}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-indigo-200"
            required
          >
            <option value="">Select Author</option>
            {teamMembers.map((member) => (
              <option key={member._id} value={member._id}>
                {member.name} ({member.title})
              </option>
            ))}
          </select>

          <input
            type="text"
            name="categories"
            value={formData.categories}
            onChange={handleChange}
            placeholder="Categories (comma separated)"
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-indigo-200"
          />
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="Tags (comma separated)"
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-indigo-200"
          />
          <input
            type="text"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            placeholder="Slug"
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-indigo-200"
            required
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-indigo-200"
          >
            <option value="">Select Status</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>

          <input
            type="file"
            multiple
            onChange={(e) => setImages(Array.from(e.target.files))}
            className="w-full border px-3 py-2 rounded-lg"
            required
          />

          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mt-3">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="relative border rounded-lg overflow-hidden shadow-sm"
                >
                  <img
                    src={URL.createObjectURL(img)}
                    alt="preview"
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                  >
                    <ImCross size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded-lg font-medium transition"
          >
            {loading ? "Saving..." : "Add Article"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddArticle;
