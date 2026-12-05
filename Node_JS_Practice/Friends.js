const express = require("express")
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")


//Appliaction initailization
const app = express();

app.use(express.json());

//Middleware
function middleware(req, res, next) {
    let login = false;
    if (login) {
        next();
    } else {
        res.send("Please login first");
    }
}

//Schema declaration
let friendSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is missing"],
        minlength: [3, "Minimum length of name must be 3"]
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Others"],
        required: [true, "Please Enter gender"]
    },
    dob: {
        type: Date,
        required: [true, "DOB is missing"]
    },
    email: {
        type: String,
        required: [true, "Please enter email"],
        unique: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },
    phone: {
        type: String,
        required: [true, "Please enter Phone no."],
        unique: true,
        minlength: [10, "Invalid length of phone no."]
    },
    city: {
        type: String,
        required: [true, "City is missing"],
        minlength: [3, "Minimum length of city must be 3"]
    },
    hobbies: {
        type: [String],
        default: []
    },
    relationship: {
        type: String,
        enum: ["School Friend", "College Friend", "Neighbour", "Other"],
        default: "Other"
    }
}, { timestamps: true })

//Model declaration
let friendModel = mongoose.model("friends", friendSchema);

//API section

//Get all friends
app.get("/friends",middleware, (req, res) => {
    friendModel.find()
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
})

//Get one single friend
app.get("/friends/:id", (req, res) => {
    let friend_id = req.params.id;

    friendModel.findOne({ name: friend_id })
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
})

//Insert friend's
app.post("/friends", (req, res) => {
    let friend_data = req.body;

    friendModel.create(friend_data)
        .then((data) => {
            res.send("Friend's data stored");
        })
        .catch((error) => {
            console.log(error);
        })
})

//Update friend's
app.put("/friends/:id", (req, res) => {
    let friend_data = req.body;
    let friend_id = req.params.id;
    friendModel.findByIdAndUpdate(friend_id, friend_data)
        .then(() => {
            res.send("Friend's data updated");
        })
        .catch((error) => {
            console.log(error);
        })
})

app.patch("/friends/:id", (req, res) => {
    let friend_data = req.body;
    let friend_id = req.params.id;
    friendModel.findByIdAndUpdate(friend_id, friend_data)
        .then(() => {
            res.send("Friend's data updated");
        })
        .catch((error) => {
            console.log(error);
        })
})

//Delete an friend
app.delete("/friends/:id", (req, res) => {
    let friend_id = req.params.id;
    friendModel.findByIdAndDelete(friend_id)
        .then(() => {
            res.send("Friend's data deleted");
        })
        .catch((error) => {
            console.log(error);
        })
})

//MongoDB connection
mongoose.connect("mongodb://localhost:27017/Friends")
    .then(() => {
        console.log("MongoDB connected successfully !!");
    })
    .catch((error) => {
        console.log(error);
    })

//Port assigning
app.listen(6969, () => {
    console.log("Server ported at 6969");
})