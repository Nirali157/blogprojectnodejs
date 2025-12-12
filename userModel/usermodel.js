const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    username: {
        type: String
    },
    password: {
        type: String
    }
})

const userModel = mongoose.model('mvccookie', userSchema)

module.exports = userModel