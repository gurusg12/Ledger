const env = require("dotenv")
env.config()
const express = require('express');
const connectDB = require('./src/db');
const app = express()
const cors  = require("cors")

connectDB();
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
const route = require("./src/routes");

app.use("/api" , route)

app.get("/" , function(req ,res){
    res.send("guru")
})

app.listen(PORT, ()=>{
    console.log(`server is listening on ${PORT}`)
})
