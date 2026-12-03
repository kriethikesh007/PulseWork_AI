//Importing reqiured modules
const express = require("express");
const mongoose = require("mongoose")

//Creating a Server
const app = express();
app.use(express.json());


//Schema for Plants
let plantSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is missing"],
        minlength: [3, "Minimum name length is 3"]
    },
    type: {
        type: String,
        enum: ["Indoor", "Outdoor"],
        required: [true, "Type is missing"]
    },
    soilType: {
        type: String,
        enum: ["red soil", "black soil", "white soil", "alluvial soil"],
        required: [true, "Soil Type is missing"]
    },
    plantCategory: {
        type: String,
        enum: ["Flower", "Fruits", "Vegetables"],
        required: [true, "Plant Type is missing"]
    }
}, { timestamps: true })

//Model Creation
let plantModel = mongoose.model("plants", plantSchema);

//API

app.get("/plant", (req, res) => {
    plantModel.find()
        .then((data) => {
            res.send(data);
        })
})

// Getting a specific plant
app.get("/plant/:id", (req, res) => {
    let plant_id = req.params.id;
    plantModel.findOne({ _id: plant_id })
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            res.send(error);
        })
})

app.post("/plant", (req, res) => {
    let body = req.body;
    plantModel.create(body)
        .then(() => res.send("Plant created"))
        .catch((error) => console.log(error))
})

app.patch("/plant/:id", (req, res) => {
    let plant_id = req.params.id;
    let new_data = req.body;
    plantModel.findByIdAndUpdate(plant_id, new_data)
        .then(() => {
            res.send("Plant updated");
        })
        .catch(() => {
            res.send(error);
        })
})

app.put("/plant/:id", (req, res) => {
    let plant_id = req.params.id;
    let new_data = req.body;
    plantModel.findByIdAndUpdate(plant_id, new_data)
        .then(() => {
            res.send("Plant updated");
        })
        .catch(() => {
            res.send(error);
        })
})

app.delete("/plant/:id", (req, res) => {
    let plant_id = req.params.id;
    plantModel.findOne({ _id: plant_id })
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            res.send(error);
        })
    plantModel.findByIdAndDelete(plant_id)
        .then(() => {
            res.send("Plant Deleted");
        })
        .catch(() => {
            res.send(error);
        })
})


//MongoDB connection
mongoose.connect("mongodb://localhost:27017/Express1")
    .then(() => {
        console.log("!! MongoDB connected !!");
    })
    .catch((error) => {
        console.log(error);
    })
//Allocating server port
app.listen(7007, () => {
    console.log("Server is running on Port 7007")
})