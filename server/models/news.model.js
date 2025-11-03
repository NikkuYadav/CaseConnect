import mongoose from "mongoose";

const ArticleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subheading: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "TeamMember", required: true },
  images: [{ type: String }], 
  categories: [{ type: String }],
  tags: [{ type: String }],
  slug: { type: String, unique: true, required: true },
  status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
}, { timestamps: true });

const Article =  mongoose.model("Article", ArticleSchema);
export default Article;
