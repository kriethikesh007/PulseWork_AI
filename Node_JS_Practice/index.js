// //Sync Manner
// // const fs = require('fs')
// // // let data = fs.readFileSync("DarkComics.txt","utf-8");
// // let up = fs.appendFileSync("DarkComics.txt","\nButterfly");
// // console.log(up); 

// // Async Manner
// // const fs = require('fs')
// // fs.appendFile("DarkComics.txt", "\nStephen Wolf", (data, err) => {
// //     if (err) {
// //         console.error(err);
// //     } else
// //         console.log(data);
// // });

// let del = fs.unlinkSync("DarkComics.txt");
// console.log(del);


// console.log(a);

// let b = a.filter((ele)=>{
//     return ele==44;
// })
// console.log(b)


let a = [11,22,33,44,55,66]
a.shift()
console.log(a)
a.push(11)
console.log(a)
a.unshift(77)
console.log(a)
a.splice(2,1)
console.log(a)