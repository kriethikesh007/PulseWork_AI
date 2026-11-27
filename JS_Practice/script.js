// console.log("Hello Bruce Mama");
// console.log(document);
// let box = document.getElementById("box");
// console.log(box);
// box.innerHTML = "<h1>Hari</h1>";
// box.style.backgroundColor = "blue";
// box.style.width = "100%";

// function change1() {
//     box.style.backgroundColor = "green";
// }

// function change2() {
//     box.style.backgroundColor = "blue";
// }

let body = document.getElementsByTagName("body")[0];
console.log(body);

function Toggle(){
    body.classList.toggle("dark");
}
// function toggle_dark(){
//     body.style.backgroundColor = "black";
//     body.style.color = "white";
// }

// function toggle_light(){
//     body.style.backgroundColor = "white";
//     body.style.color = "black";
// }