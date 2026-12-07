//Importing modules
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("./Schema/userSchema");
const foodModel = require("./Schema/foodSchema");

//Create an Server
const app = express();
app.use(express.json());

//Register Endpoints
app.post("/register", async (req, res) => {
    let user_cred = req.body;
    try {
        bcrypt.hash(user_cred.password, 10, async (error, hp) => {
            if (!error) {
                user_cred.password = hp;
                let data = await userModel.create(user_cred)
                    .then(() => {
                        res.status(201).send("User created");
                    })
                    .catch((error) => {
                        console.log(error);
                    })
            }
        })
    }
    catch (error) {
        console.log(error);
        res.status(500);
    }
})

// Login Endpoint
app.post("/login", async (req, res) => {
    let user_cred = req.body;
    try {
        let data = await userModel.findOne({ email: user_cred.email });
        if (data) {
            bcrypt.compare(user_cred.password, data.password, (error, success) => {
                if (error) {
                    return res.status(500).send(error);
                }
                if (success) {
                    jwt.sign(user_cred.email, "Tiger&Lion", (error, token) => {
                        if (error) {
                            return res.status(500).send(error);
                        }
                        res.send({
                            message: "The login is successful",
                            Token: token
                        });
                    });
                }
                else {
                    res.status(401).send({ message: "Invalid password" });
                }
            });
        }
        else {
            res.status(404).send({ message: "User not found" });
        }
    }
    catch (error) {
        res.status(500).send(error);
    }
});

//Food Endpoint
app.get("/foods", async (req, res) => {
    try {
        let data = await foodModel.find()
        res.send(data);
    }
    catch (error) {
        console.log(error);
    }
})

//Connect mongoDB
mongoose.connect("mongodb://localhost:27017/Nutrify")
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((error) => {
        console.log(error);
    })

//Assigning the port
app.listen(3000, () => {
    console.log("Server is running on port 3000");
})