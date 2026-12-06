const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const limiter = require("express-rate-limit")
const helmet = require("helmet")

const app = express();
app.use(express.json());
app.use(helmet());

let range = limiter.rateLimit({
    windowMs: 10 * 1000,
    limit: 5,
    message: "Wait for 10 sec"
})

function middleware(req, res, next) {
    let authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.send("Token not found");
    }

    let token = req.headers.authorization.split(" ")[1];
    if (!token) {
        console.log("Token not found");
    }
    jwt.verify(token, "OTTJWT", (error, sucess) => {
        if (sucess) {
            next();
        } else {
            console.log(error);
        }
    })
}

let ottSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is missing"],
        trim: true,
        minlength: [3, "minimum 3 character is needed"]
    },
    age: {
        type: Number,
        required: [true, "Age is missing"],
        min: [12, "Age should be minimum 12+"]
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
        required: [true, "Password is missing"]
    }
}, { timestamps: true })

let ottModel = mongoose.model("ott", ottSchema);

app.post("/ott/login", (req, res) => {
    let user_cred = req.body;

    ottModel.findOne({ email: user_cred.email })
        .then((data) => {
            if (!data) {
                return res.send("Invalid email or password");
            }
            bcrypt.compare(user_cred.password, data.password, (error, sucess) => {
                if (sucess) {
                    jwt.sign(data.email, "OTTJWT", (error, token) => {
                        if (token) {
                            res.send({ "message": "Login Sucess", "Token": token });
                        } else {
                            res.send("Token not generated");
                        }
                    })
                } else {
                    res.send("Incorrect pwd");
                }
            })
        })
})

app.get("/ott", range, middleware, (req, res) => {
    ottModel.find()
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
})

app.get("/ott/:id", range, middleware, (req, res) => {
    let user_id = req.params.id;
    ottModel.findOne({ _id: user_id })
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
})

app.post("/ott", range, middleware, (req, res) => {
    let user_details = req.body;
    bcrypt.hash(user_details.password, 10, (error, hashed_pwd) => {
        if (!error) {
            user_details.password = hashed_pwd;
            ottModel.create(user_details)
                .then(() => res.send("User created"))
                .catch((error) => console.log(error))
        }
    })
})

app.put("/ott/:id", range, middleware, (req, res) => {
    let user_id = req.params.id;
    let new_data = req.body;
    ottModel.findByIdAndUpdate(user_id, new_data)
        .then(() => {
            res.send("User updated");
        })
        .catch((error) => {
            console.log(error);
        })
})

app.patch("/ott/:id", range, middleware, (req, res) => {
    let user_id = req.params.id;
    let new_data = req.body;
    ottModel.findByIdAndUpdate(user_id, new_data)
        .then(() => {
            res.send("User updated");
        })
        .catch((error) => {
            console.log(error);
        })
})

app.delete("/ott/:id", range, middleware, (req, res) => {
    let user_id = req.params.id;
    ottModel.findByIdAndDelete(user_id)
        .then(() => {
            res.send("User Deleted");
        })
        .catch((error) => {
            console.log(error);
        })
})



mongoose.connect("mongodb://localhost:27017/Ott")
    .then(() => {
        console.log("MongoDb connected");
    })
    .catch((error) => {
        console.log(error);
    })

app.listen(1111, () => {
    console.log("Server started at port \"1111\" ");
})