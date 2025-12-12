const user=require("../userModel/usermodel")
const Register = async (req, res) => {
    const data = await user.create(req.body)
    res.send("User Registered")
}

const Login = async (req, res) => {
    const { username, password } = req.body

    const data = await user.findOne({ username })

    if (!data) return res.send("User not found")
    if (data.password !== password) return res.send("Password incorrect")

    res.cookie("data", data._id).redirect("/user/blog/all")
}



const signUp=(req,res)=>{
    res.render("register")
}

const signIn=(req,res)=>{
    res.render("login")
}


module.exports={Register,Login,signIn,signUp}