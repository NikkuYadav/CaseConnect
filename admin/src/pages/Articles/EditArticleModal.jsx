import React, { useState } from "react";
import { axiosInstance } from "../../utils/axiosInstance";

const EditArticleModal = ({ article, onClose, onUpdated }) => {
  const [formData, setFormData] = useState({
    title: article.title || "",
    subheading: article.subheading || "",
    content: article.content || "",
    slug: article.slug || "",
    status: article.status || "draft",
    categories: article.categories || "",
    tags: article.tags || "",
  });

  // Existing + new images state
  const [existingImages, setExistingImages] = useState(article.images || []); // from DB
  const [newImages, setNewImages] = useState([]); // files selected by user
  const [previewUrls, setPreviewUrls] = useState([]); // local preview of new files
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(files);

    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
  };

  const handleRemoveExisting = (idx) => {
    setExistingImages(existingImages.filter((_, i) => i !== idx));
  };

  const handleRemoveNew = (idx) => {
    setNewImages(newImages.filter((_, i) => i !== idx));
    setPreviewUrls(previewUrls.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      // Keep only remaining existing images
      data.append("existingImages", JSON.stringify(existingImages));

      // Add new images
      newImages.forEach((file) => {
        data.append("images", file);
      });

      const res = await axiosInstance.put(
        `/article/update/${article._id}`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      onUpdated();
      onClose();
    } catch (error) {
      console.error("Error updating article:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-40 flex justify-center items-center z-20">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[600px] max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold mb-4">Edit Article</h2>
          <button
            type="button"
            className="text-gray-600 hover:text-red-500 text-3xl"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block font-medium mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              placeholder="Enter article title"
            />
          </div>

          {/* Subheading */}
          <div>
            <label className="block font-medium mb-1">Subheading</label>
            <input
              type="text"
              name="subheading"
              value={formData.subheading}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              placeholder="Enter subheading"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block font-medium mb-1">Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="5"
              className="w-full border px-3 py-2 rounded"
              placeholder="Enter content"
            />
          </div>

          {/* Slug */}
          <div>
            <label className="block font-medium mb-1">Slug</label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              placeholder="Enter slug"
            />
          </div>

          {/* Categories */}
          <div>
            <label className="block font-medium mb-1">Categories</label>
            <input
              type="text"
              name="categories"
              value={formData.categories}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              placeholder="Categories (comma separated)"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block font-medium mb-1">Tags</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              placeholder="Tags (comma separated)"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block font-medium mb-1">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block font-medium mb-1">Upload Images</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
            />

            {/* Existing Images */}
            <p className="mt-3 font-semibold">Existing Images</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {existingImages.map((url, idx) => (
                <div key={idx} className="relative">
                  <img
                    src={url}
                    alt="existing"
                    className="w-20 h-20 object-cover rounded border"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveExisting(idx)}
                    className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full px-1"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* New Images */}
            {previewUrls.length > 0 && (
              <>
                <p className="mt-3 font-semibold">New Images</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {previewUrls.map((url, idx) => (
                    <div key={idx} className="relative">
                      <img
                        src={url}
                        alt="new preview"
                        className="w-20 h-20 object-cover rounded border"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveNew(idx)}
                        className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full px-1"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditArticleModal;
