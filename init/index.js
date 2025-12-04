const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js")  //rquire kar lo model ko from listing.js   //.. ->parent la ja pahile

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust"

main()
.then(()=>{
    console.log("Connected to db");
})
.catch((err)=>{
    console.log(err);
});

async function main() 
{
  await mongoose.connect(MONGO_URL);
}

const initDB = async ()=>{
    await Listing.deleteMany({});
    //map creates new array
    initData.data = initData.data.map((obj)=>({ ...obj , owner : "692a82dee0b1b23a779078c6"}));  //add this line
    await Listing.insertMany(initData.data);
    // initData is likely an object that contains a key called data, and
// The actual array of listings to insert is inside that data key.
    console.log("data was initialised");
}

initDB(); 