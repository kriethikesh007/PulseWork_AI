//Sync Manner
// const fs = require('fs')
// // let data = fs.readFileSync("DarkComics.txt","utf-8");
// let up = fs.appendFileSync("DarkComics.txt","\nButterfly");
// console.log(up); 

// Async Manner
// const fs = require('fs')
// fs.appendFile("DarkComics.txt", "\nStephen Wolf", (data, err) => {
//     if (err) {
//         console.error(err);
//     } else
//         console.log(data);
// });

let del = fs.unlinkSync("DarkComics.txt");
console.log(del);