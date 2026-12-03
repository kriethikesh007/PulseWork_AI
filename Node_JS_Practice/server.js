const fs = require('fs')
const http = require('http');
const url = require("url");

http.createServer((req, res) => {
    //console.log(url.parse(req.url,true));
    let parsedURL = (url.parse(req.url, true));
    let id = parsedURL.query.id;
    console.log(id);
    if (parsedURL.pathname == "/products" && req.method === 'GET' && id != undefined) {
        let products = fs.readFileSync("products.json", "utf-8");
        let aob = JSON.parse(products);
        let found = aob.find((e) => {
            return e.id == id;
        })
        if(found){
            res.end(JSON.stringify(found));
        }
        else{
            res.end("product not found")
        }
    }
    else if (parsedURL.pathname == "/products" && req.method == 'GET') {
        res.end(fs.readFileSync("products.json", "utf-8"))
    }
    else if (req.url == "/products" && req.method === 'POST') {
        let data = "";
        req.on("data", (chunk) => {
            data = data + chunk;
        })
        req.on("end", () => {

            let products = fs.readFileSync("products.json", "utf-8");
            let aob = JSON.parse(products);
            let new_pro = JSON.parse(data);
            aob.push(new_pro);
            fs.writeFile("products.json", JSON.stringify(aob), (err, data) => {
                if (!err) {
                    res.end("Products added sucessfully");
                } else {
                    res.end(err);
                }
            })

        })
    }
    else if (req.url = "/recipes" && req.method === 'GET') {
        res.end(fs.readFileSync("recipe.json", "utf-8"))
    }
    else if (req.url = "/recipes" && req.method === 'POST') {
        let data = "";
        req.on("data", (part) => {
            data = data + part;
        })
        req.on("end", () => {
            let recipe = fs.readFileSync("recipe.json", "utf-8");
            let aob = JSON.parse(recipe);
            let new_recipe = JSON.parse(data);
            aob.push(new_recipe);
            fs.writeFile("recipe.json", JSON.stringify(aob), (err, data) => {
                if (!err) {
                    res.end("Recipe added")
                }
                else {
                    res.end(err);
                }
            })

        })
    }
    else if (req.url == "/products" && req.method === 'PUT') {
        res.end("Updating all products")
    }
    else if (req.url == "/products" && req.method === 'DELETE') {
        res.end("Deleting all products")
    }
    else if (req.url == "/products" && req.method === 'HEAD') {
        res.end("Heading all products")
    }
    else {
        res.end("Page not found")
    }
}).listen(3070)