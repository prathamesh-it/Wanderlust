if(process.env.NODE_ENV != "production")
{
    require('dotenv').config();
}
console.log(process.env.SECRET) ;

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const user = require("./models/user.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const MONGO_URL = process.env.MONGO_URL;

main()
.then(()=>{
    console.log("Connected to db");
})
.catch((err)=>{
    console.log(err);
})

async function main() 
{
  await mongoose.connect(MONGO_URL);
}
 
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.use(express.json());  // for JSON requests
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname , "/public")));

const store = MongoStore.create({
    mongoUrl : MONGO_URL,
    crypto:{
        secret: process.env.MONGO_URL, 
    },
    touchAfter:24 * 3600,
});

store.on("error" , ()=>{
    console.log("ERROR in MONGO SESSION STORE" , err);
});

// Express वर session चालू करणे
const sessionOptions = {
    store,
    secret : "mysupersecretcode",
    resave : false,
    saveUninitialized : false,
    cookie :{
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,   //ik hafte baad 7 din 24 ghante 60 min 60 sec 1000 miliseconds
        maxAge : 7 * 24 * 60 * 60 * 1000,
        httpOnly : true,  //to prevent from cross scripting attack
    },
};


app.use(session(sessionOptions));
app.use(flash());


app.use(passport.initialize()); 
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

// use static serialize and deserialize of model for passport session support  also ref this from docx'
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next) =>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    
    next();
});  

// app.get("/demouser" ,async (req , res)=>{
//     let fakeUser = new User({
//         email : "student@gmail.com,",
//         username : "delta-student"  
//     });

//     let registeredUser =  await User.register(fakeUser , "helloworld");
//     // register is static method 1st para is user and 2nd para is passworld also automatically check username is unique or not
//     res.send(registeredUser);
// })

///////RESTRUCTING LISTINGS/////////
app.use("/listings" , listingRouter);

///////RESTRUCTING REVIEWS/////////
app.use("/listings/:id/reviews" , reviewRouter);

/////////USER ROUTER///////
app.use("/" , userRouter);

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

app.use((err , req , res , next) =>{
    console.log(err);
    let {statusCode = 500, message = "Something went wrong"} = err;
    //res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs" , {err})
})

app.listen(8080 , ()=>{
    console.log("Server is listening to port 8080");
});