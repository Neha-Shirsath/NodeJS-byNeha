# NodeJS-byNeha

### Node Js is Runtime Environment for JavaScript  

- NodeJS is a embeded V8 Engine + C++ Engine
- We can craete webservers
- Has only core functionalities(Window obj removed, DOM,UI removed)

#### Modules --
- using another files data in another file
- first export that file then import
- Export : 
        *Default Export*
        - module.exports = {};
        *Export Objects*
        - exports.fucntion_name = () => ;

- Import : const math = require("./math");


### File Handlling
- opns on file
- import fs (const fs = require("fs"))
- Create file : writeFileSync(filename, content), writeFile(filename, content, (err)=>{})
- Read file : 
            - readfileSync(filename, "utf-8") : returns value
            - readFile(filename, "utf-8", (err, result) = {}) : callback funct
- asynchronous expects call back func = (err, result = {})

- Append file : appendFileSync(filename, content), appendFile()
- Copy file : fs.cpSync("filename", "cpyfilename")
- Delete file : fs.unlinkSync(filename)


- Synchronous - Blocking Req - blocks event loop - slow downs server
- use always asynchronous

### Build HTTP Server
- const http = require("http")
- to create web server : http.createServer()
- to handle it - process incoming request = callback function -
- http.createServer(req, res() => {})
- req - info about client(ip address, user, for wht request)

- To run serevr - Port is needed - Listen to Port
- server.listen(8000, () => {})


### Handlling URLs
- URL - Uniform Resource Locator
- http : No SSL certificate (less Secure)
- https : SSL certificate (Secure) - encrypted
- url has - Protocol | Domain | Path
- Query Parameter - in url after "?".....
- SERVER : Take request -> Parse URL(what user wants) -> Take data from databse -> Give to user