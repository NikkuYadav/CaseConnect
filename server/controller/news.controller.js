import Article from "../models/news.model.js";
import cloudinary from "../utils/cloudinary.js";

export const createArticle = async (req, res) => {
  try {
    const {
      title,
      subheading,
      content,
      author,
      categories,
      tags,
      slug,
      status,
    } = req.body;

    // Validate required fields
    if (!title || !subheading || !content || !author || !slug) {
      return res
        .status(400)
        .json({ message: "All required fields must be provided" });
    }

    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one article image is required" });
    }

    // Upload multiple images to Cloudinary
    const uploadResults = await Promise.all(
      req.files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { folder: "articles", resource_type: "image" },
              (error, result) => {
                if (error) return reject(error);
                resolve(result.secure_url);
              }
            );
            stream.end(file.buffer);
          })
      )
    );

    const newArticle = new Article({
      title,
      subheading,
      content,
      author,
      images: uploadResults,
      categories,
      tags,
      slug,
      status,
    });

    await newArticle.save();

    res.status(201).json({
      message: "Article created successfully",
      data: newArticle,
    });
  } catch (error) {
    console.error("Controller error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Update Article Controller
export const updateArticle = async (req, res) => {
  try {
    const { id } = req.params;

    // These come from frontend formData
    const {
      title,
      subheading,
      content,
      author,
      categories,
      existingImages, // stringified array from frontend
    } = req.body;

    // Parse existing images
    let finalImages = [];
    if (existingImages) {
      try {
        finalImages = JSON.parse(existingImages); // keep only selected images
      } catch (err) {
        console.error("Error parsing existingImages:", err);
      }
    }

    // Upload new files if provided
    if (req.files && req.files.length > 0) {
      const uploadResults = await Promise.all(
        req.files.map(
          (file) =>
            new Promise((resolve, reject) => {
              const stream = cloudinary.uploader.upload_stream(
                { folder: "articles", resource_type: "image" },
                (error, result) => {
                  if (error) return reject(error);
                  resolve(result.secure_url);
                }
              );
              stream.end(file.buffer);
            })
        )
      );

      finalImages = [...finalImages, ...uploadResults]; // merge old + new
    }

    // Build update object
    const updateData = {
      title,
      subheading,
      content,
      author,
      categories,
      images: finalImages,
    };

    // Update DB
    const updatedArticle = await Article.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedArticle) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(updatedArticle);
  } catch (error) {
    console.error("Update Article Error:", error);
    res.status(500).json({ message: "Error updating article" });
  }
};



export const getAllArticles = async (req, res) => {
  try {
    const { page = 1, limit = 5, search = "" } = req.query;

    const query = search ? { title: { $regex: search, $options: "i" } } : {};

    const total = await Article.countDocuments(query);
    const articles = await Article.find(query)
      .populate("author", "name")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      message: "All articles fetched successfully",
      data: articles,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Error fetching articles:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getArticleById = async (req, res) => {
  const { id } = req.params;
  try {
    const article = await Article.findById(id);
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.status(200).json({
      message: "Article fetched successfully",
      data: article,
    });
  } catch (error) {
    console.error("Error fetching article:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const deleteArticle = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedArticle = await Article.findByIdAndDelete(id);
    if (!deletedArticle) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.status(200).json({
      message: "Article deleted successfully",
      data: deletedArticle,
    });
  } catch (error) {
    console.error("Error deleting article:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
