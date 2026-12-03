const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());

let userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is missing"],
        minlength: [3, "Minimum name length is 3"]
    },
    email: {
        type: String,
        required: [true, "Email is missing"],
        minlength: [6, "Minimum email length is 6"],
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address"
        ],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is missing"],
        minlength: [8, "Minimum name length is 8"]
    },
    dob: {
        type: Date,
        required: [true, "DOB is missing"],
    }
}, { timestamps: true })


let userModel = mongoose.model("users", userSchema);


app.get("/user", (req, res) => {
    userModel.find()
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
})

app.get("/user/:id", (req, res) => {
    let user_id = req.params.id;
    userModel.findOne({ _id: user_id })
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
})

app.post("/user", (req, res) => {
    let user_detail = req.body;
    bcrypt.hash(user_detail.password, 10, (error, hashed_pwd) => {
        if (!error) {
            user_detail.password = hashed_pwd;
            userModel.create(user_detail)
                .then(() => res.send("User created"))
                .catch((error) => console.log(error))
        }

    })


})

app.patch("/user/:id", (req, res) => {
    let user_id = req.params.id;
    let new_data = req.body;
    userModel.findByIdAndUpdate(user_id, new_data)
        .then(() => {
            res.send("User updated");
        })
        .catch((error) => {
            res.send(error);
        })
})

app.put("/user/:id", (req, res) => {
    let user_id = req.params.id;
    let new_data = req.body;
    userModel.findByIdAndUpdate(user_id, new_data)
        .then(() => {
            res.send("User updated");
        })
        .catch((error) => {
            res.send(error);
        })
})

app.delete("/user/:id", (req, res) => {
    let user_id = req.params.id;
    userModel.findByIdAndDelete(user_id)
        .then(() => {
            res.send("User Deleted");
        })
        .catch((error) => {
            res.send(error);
        })
})


mongoose.connect("mongodb://localhost:27017/Users")
    .then(() => {
        console.log("MongoDB connected ")
    })
    .catch((error) => {
        console.log(error);
    })

app.listen(7707, () => {
    console.log("Server ported at 7707");
})

