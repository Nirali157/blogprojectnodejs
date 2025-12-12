const express = require("express")
const isAuth = require("../middleware/Auth")
const Blog = require("../userModel/blogModel")
const { addBlog, allBlog, editBlogPage, updateBlog, deleteBlog } = require("../Controller/blogController")

const blogrouter = express.Router()

blogrouter.get("/add", isAuth,async (req, res) => {
   const blogs = await Blog.find({ userId: req.cookies.data })
    res.render("blog", { blogs })
})

blogrouter.post("/add", isAuth, addBlog)
blogrouter.get("/all", isAuth, allBlog)
blogrouter.get("/edit/:id", isAuth, editBlogPage)
blogrouter.post("/update/:id", isAuth, updateBlog)
blogrouter.get("/delete/:id", isAuth, deleteBlog)

module.exports = blogrouter
