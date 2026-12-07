const express = require("express")
const sample = require("./sample_m")

const app = express();


console.log(sample.a);
console.log(sample.b.name);
console.log(sample.doSomthing());

app.listen(2222,()=> {
    console.log("2222 is the new server");
})

