import express from "express";
import {
  createArticle,
  deleteArticle,
  getAllArticles,
  getArticleById,
  updateArticle,
} from "../controller/news.controller.js";
import upload from "../utils/multer.js";

const newsRouter = express.Router();

newsRouter.post("/article/create", upload.array("images", 5), createArticle);
newsRouter.put("/article/update/:id", upload.array("images", 5), updateArticle);
newsRouter.get("/article/getAll", getAllArticles);
newsRouter.get("/article/getById/:id", getArticleById);
newsRouter.delete("/article/delete/:id", deleteArticle);

export default newsRouter;
