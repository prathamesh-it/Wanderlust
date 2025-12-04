const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

// Only extra fields need to be defined; username & password are handled by plugin
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    }
});

// Apply plugin
userSchema.plugin(passportLocalMongoose); 

module.exports = mongoose.model("User", userSchema);











// const mongoose = require("mongoose");
// const passportLocalMongoose = require("passport-local-mongoose");

// // We dont need to specifically define username and password as passport-local-mongoose automatically creates it in database itself also applies hashing and salting to username and password

// const userSchema = new mongoose.Schema({
//     email: {
//         type: String,
//         required: true
//     }
// });

// userSchema.plugin(passportLocalMongoose); // correct now

// module.exports = mongoose.model("User", userSchema);



