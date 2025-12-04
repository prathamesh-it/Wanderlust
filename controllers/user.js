const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

module.exports.signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser); 
        // Auto login after signup
        req.login(registeredUser, err => {
            if (err) throw err;
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

module.exports.login = async(req, res) => {
        req.flash("success", `Welcome back, ${req.user.username}!`);
        let redirectUrl = res.locals.redirectUrl  || "/listings"
        res.redirect(redirectUrl);
};

module.exports.logout = (req , res, next)=>{
    req.logout((err)=>{
        if(err){  //logout karte hue error aya to next ko call
            return next();
        }
        req.flash("success" , "You are logged out!");
        res.redirect("/listings");
    })
};