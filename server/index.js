const http = require("http");
const fs = require("fs");

const myServer = http.createServer((req, res) => {
    const log = `${Date.now()} : New request : ${req.url}\n`
    fs.appendFile("log.txt", log , (err, data) => {
        res.end("Hello from Server")
    });
});

myServer.listen(3000, () => {
    console.log("Server is running on port 3000");
});
