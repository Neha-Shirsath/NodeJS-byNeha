// const http = require("http");
// const fs = require("fs");
// const url = require("url");

const express = require("express");

// const myServer = http.createServer((req, res) => {
//     const log = `${Date.now()} : New request : ${req.method} & ${req.url}\n`;
    
//     const myUrl = url.parse(req.url,true);
//     console.log(myUrl);
//     fs.appendFile("log.txt", log , (err, data) => {
//         switch(myUrl.pathname){
//             case "/":
//                 res.end("Home Page");
//                 break;
//             case "/about":
//                 const username= myUrl.query.myname;
//                 res.end(`About Page - Hi ${username}`);
//                 break;
//             default:
//                 res.end("404 not found");
//         }
//     });
// });


const app = express();

app.get("/", (req, res) => {
    return res.send("Hello from Home Page");
})

app.get("/about", (req, res) => {
    return res.send("Hello from About Page" + "\n" + " Hey " + req.query.myname);
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})

// const myServer = http.createServer(app);

// myServer.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });
