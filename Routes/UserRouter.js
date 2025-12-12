const express = require("express")
const { Register, Login, signUp, signIn, Home } = require("../Controller/UserController")
const isAuth = require("../middleware/Auth")


const U_router = express.Router()
U_router.post("/register", Register);
U_router.post("/login", Login);

U_router.get("/register",signUp)
U_router.get("/login",signIn)



module.exports = U_router