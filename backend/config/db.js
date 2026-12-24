const mongoose = require("mongoose");

const connectDB = async ()=>{
  try{
     const conn = await mongoose.connect(process.env.MONGO_URI);
     console.log('MongoDB connect successfully');
  }
  catch(err){
    console.log('MongoDB is not connected', err.message);
    process.exit(1);//it is commonly used when MongoDB connection fails.
  }
};

module.exports = connectDB;