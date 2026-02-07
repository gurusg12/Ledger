const mongoose = require("mongoose")


function connectDB (){
  try {
      mongoose.connect("mongodb://localhost:27017/shivayogi");
      console.log(`bd connect at ${"mongodb://localhost:27017/shivayogi"}`)
    
  } catch (error) {
    console.log(error)
  }
}

module.exports = connectDB