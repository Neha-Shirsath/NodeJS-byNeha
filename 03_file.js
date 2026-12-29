const fs = require("fs")

// Synchronous Write
// fs.writeFileSync("sync.txt", "Hello Synchronous world!");


// Asynchronous Write
// fs.writeFile("async.txt", "Hello Asynchronous world!", (err) => {});


// Synchronous Read
// const data = fs.readFileSync("./async.txt", "utf-8")
// console.log(data)

// Asynchronous Read
fs.readFile("./async.txt", "utf-8", (err, result) => {
    if(err){
        console.error("Error reading file:", err);
    } else {
        console.log("File content:", result);
    }
})

// Synchronous Append
fs.appendFileSync("./async.txt", "\t" + new Date().getDate().toLocaleString())

// Delete File
fs.unlinkSync("./sync.text")