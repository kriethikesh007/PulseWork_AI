const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const limiter = require("express-rate-limit")
const helmet = require("helmet");

const app = express();
app.use(express.json());
app.use(helmet());

let range = limiter.rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 5,
    message: "Too many request"
})

//Middleware
function middleware(req, res, next) {
    let token = req.headers.authorization.split(" ")[1];
    if (!token) {
        res.send("Token not found")
    }
    jwt.verify(token, "VijayTrisha@18", (error, sucess) => {
        if (sucess) {
            next();
        } else {
            res.send("Token is invalid");
        }
    })
}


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


app.get("/user", range, middleware, (req, res) => {
    userModel.find()
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
})

app.get("/user/:id", range, middleware, (req, res) => {
    let user_id = req.params.id;
    userModel.findOne({ _id: user_id })
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
})

app.post("/login", (req, res) => {
    let user_Cred = req.body;

    userModel.findOne({ email: user_Cred.email })
        .then((data) => {
            bcrypt.compare(user_Cred.password, data.password, (error, sucess) => {
                if (sucess) {
                    jwt.sign(data.email, "VijayTrisha@18", (error, token) => {
                        if (token) {
                            res.send({ "message": "Login Successfully", "token": token, "name": data.name });
                        } else {
                            res.send("Token not generated");
                        }
                    })

                }
                else {
                    res.send("Incorrect");
                }
            })
        })
})
app.post("/user", middleware, (req, res) => {
    let user_detail = req.body;
    
    bcrypt.hash(user_detail.password, 10, (error, hp) => {
        if (!error) {
            user_detail.password = hp;
            userModel.create(user_detail)
                .then(() => res.send("User created"))
                .catch((error) => console.log(error))
        }
    })

})

app.patch("/user/:id", middleware, (req, res) => {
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

app.put("/user/:id", middleware, (req, res) => {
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

app.delete("/user/:id", middleware, (req, res) => {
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
