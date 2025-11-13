import express from "express"
import formidable from "express-formidable"
import { blogphoto, createBlog, deleteBlog, getAllBlogs, getSingleBlog, updateBlog } from "../controllers/blogControllers.js"
import { isLoggedIn } from "../middlewares/authMiddlewares.js"

const router = express.Router()
router.post("/create-blog",isLoggedIn,formidable(),createBlog)
router.get("/all-blogs",getAllBlogs)
router.get("/cover-image/:id",blogphoto)
router.get("/blog/:slug",getSingleBlog)
router.put("/update-blog/:slug",isLoggedIn,formidable(),updateBlog)
router.delete("/delete-blog/:id",isLoggedIn,deleteBlog)
export default router