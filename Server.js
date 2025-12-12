const express = require('express')
const cookieParser = require('cookie-parser')

const db = require("./config/db")
const U_router = require('./Routes/UserRouter')
const blogrouter = require('./Routes/blogRouter')


const app = express()



app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded())
app.use(cookieParser())

app.use("/user", U_router)
app.use("/user/blog",blogrouter)

app.listen(8100, () => {
    console.log('server listen')
})

