const mongoose = require("mongoose");
const review = require("./review");
const Schema = mongoose.Schema;  //bar bar mongoose.scehma na likhna pade

const Review = require("./review.js")

//Schema 
const listingSchema = new Schema({
    title : {
        type : String,
        required : true,
    },
    description : String,
    image :{
       url :String,
       filename:String,
    },
    price : Number,
    location : String,
    country : String,
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : "review"
        }
    ],
    owner : {
        type:Schema.Types.ObjectId,
        ref : "User",
    },
    geometry : {
        type: {
            type: String,
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number], 
            required: true
        },
    },
    category:{
        type:String,
        enum :["mountains","arctic","farms","deserts"]
    }

});

listingSchema.post("findOneAndDelete" , async(listing)=>{
    if(listing)
    {
        await Review.deleteMany({_id : {$in : listing.reviews}});
    }
    
});

//model
const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;