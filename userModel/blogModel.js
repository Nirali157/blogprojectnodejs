const mongoose = require("mongoose")

const blogSchema = new mongoose.Schema({
    title:  {
        type: String
    },
    content: {
        type: String
    },
    userId:  {
        type: String
    }
})

module.exports = mongoose.model("blog", blogSchema)
