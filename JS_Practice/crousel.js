let margin_left = 0;
//console.log (margin_left);

let parent_id_docs = document.getElementById("parent");

console.log(parent_id_docs);

setInterval(() => {
    parent_id_docs.style.marginLeft = -margin_left + "%";
    parent_id_docs.style.transition = "2s";
    margin_left = margin_left + 100;
    setTimeout(() => {
        if (margin_left > 400) {
            parent_id_docs.style.marginLeft = 0;
            margin_left = 100;
            parent_id_docs.style.transition = "0s";
        }
    }, 1500)

}, 2000);
