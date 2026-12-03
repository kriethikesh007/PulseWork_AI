const express = require("express")
const mongoose = require("mongoose")

const app = express();

app.use(express.json());


let recipeSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please give the name"],
        min: [3, "Please give an valid name"]
    },
    price: {
        type: Number,
        required: [true, "Please give the price"],
        min: [3, "Please give an valid name"]
    },
    cusine: {
        type: String,
        enum: ["Italian", "Chinese", "Indian", "Japanese", "French", "Thai", "Turkish"],
        required: [true, "Please give the cusine"],
    }
})

let recipeModel = mongoose.model("Recipe", recipeSchema);


app.get("/recipe", (req, res) => {
    recipeModel.find()
        .then((data) => {
            res.send(data);
        })
})

app.post("/recipe", (req, res) => {
    let body = req.body;
    res.send(body);
    recipeModel.create(body)
        .then(() => {
            res.end("Recipe added successfully !!");
        })
        .catch((error) => {
            res.end(error);
        })
})




mongoose.connect("mongodb://localhost:27017/Recipe")
    .then(() => {
        console.log("!! MongoDB connected successfully !!");
    })
    .catch(() => {
        console.log("MongoDB connection failed");
    })
app.listen(7700, () => {
    console.log("Server initiated in Port 7700");
})
