const express = require("express");
const mongoose = require("mongoose");

//Connecting MongoDB
mongoose.connect("mongodb://localhost:27017/merning")
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log(err);
    })


//Creating an schema
let productSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please give the name for the product"],
        min: [2, "Plese give above 2 chars"]
    },
    price: {
        type: Number,
        required: [true, "Please give the price for the products"],
        min: [100, "Minimum price should be Hundred"],
        max: [1000000, "Maximum price should be within 10,00,000"]
    },
    quantity: {
        type: Number,
        min: [10, "Minimum price should be Hundred"],
        max: [10000, "Maximum price should be within 10,000"]
    },
    category: {
        type: String,
        enum: ["Electronics", "Clothing", "Household"],
        required: [true, "Please mention th category"]
    }
})

// Model Creation (or) Collection Creation
let productModel = mongoose.model("products", productSchema)

// Creating an Server in Express
const app = express();

app.use(express.json());

//Get all products  
app.get("/products", (req, res) => {
    productModel.find()
        .then((data) => {
            res.send(data)
        })
})
//Post product
app.post("/products", (req, res) => {
    let body = req.body;
    res.send(body);
    productModel.create(body)
        .then(() => {
            res.send({ "message": "Product added successfully" });
        })
        .catch((error) => {
            console.log(error);
        })
})  

//Put product
app.put("/products", (req, res) => {
    res.send("Putting products");
})

//Delete product
app.delete("/products", (req, res) => {
    res.send("Deleting products");
})

app.listen(7700, () => {
    console.log("Server initiated in Port 7700");
})