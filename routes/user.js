const express = require("express");
const router = express.Router();
const User = require("../models/user.js"); // import stays the same
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/user.js");


//SIGNUP FORM AND HANDLE SIGNUP
router.route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));



// Login form AND Handle login
router.route("/login")
    .get(userController.renderLoginForm)
    .post(
    saveRedirectUrl, //add this line after creating mdlware
    passport.authenticate('local', {
        failureRedirect: '/login',
        failureFlash: true
    }),
    userController.login
);

router.get("/logout" , userController.logout);

module.exports = router;






// passport.authenticate('local', ...)

// याचा अर्थ:
// "Local Strategy वापरून login verify कर."

// Local strategy म्हणजे:
// username + password DB मध्ये आहे का → दोन्ही match आहेत का हे तपासणं.

// हा middleware login फॉर्ममधील username व password वाचतो → userSchema.plugin(passportLocalMongoose) मुळे DB मध्ये search करतो.

// ✔ username exists?
// ✔ password correct?
// ✔ hashing + salt वापरून verify?

// हे सर्व Passport internally करतो.


// 2. failureRedirect: '/login'

// जर password चुकीचा असेल

// किंवा username अस्तित्वात नसेल

// किंवा काही error असेल

// → मग Passport तुला /login पेजवर परत पाठवेल.

// हा part failed login handling आहे.


// 3. failureFlash: true

// जर login fail झाला, तर Passport एक flash message टाकेल.

// उदा:
// ❌ Incorrect username
// ❌ Incorrect password

// हे message तू login.ejs मध्ये show करू शकतोस:

// <%= error %>


// failureFlash: true हे सांगतं:

// "Login fail झाल्यावर एक error message store कर, जे पुढच्या request मध्ये दाखवता येईल."