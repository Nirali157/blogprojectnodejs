const Blog = require("../userModel/blogModel")


const addBlog = async (req, res) => {
    await Blog.create({
        title: req.body.title,

        content: req.body.content,
        userId: req.cookies.data
    })
    res.redirect("/user/blog/all")
}


const allBlog = async (req, res) => {
    const blogs = await Blog.find({ userId: req.cookies.data })
    res.render("blog", { blogs })
}


const editBlogPage = async (req, res) => {
    const blog = await Blog.findById(req.params.id)
    res.render("editBlog", { blog})
}


const updateBlog = async (req, res) => {
    await Blog.findByIdAndUpdate(req.params.id, req.body)
    res.redirect("/user/blog/all")
}


const deleteBlog = async (req, res) => {
    await Blog.findByIdAndDelete(req.params.id)
    res.redirect("/user/blog/all")
}

module.exports = {
    addBlog,
    allBlog,
    editBlogPage,
    updateBlog,
    deleteBlog
}
