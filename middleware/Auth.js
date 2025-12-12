const isAuth = async (req, res, next) => {
    const  id  = req.cookies.data
    // const  id  = req.cookies

    if (id) {
        next()
    } else {
        res.redirect("/user/login")
    }

}

module.exports = isAuth 