const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("Connected to atlas");
    })
    .catch((error)=>{
        console.log(error.message)
    })

app.listen(process.env.port,()=>{
    console.log("server is running on `${process.env.port}`");
})