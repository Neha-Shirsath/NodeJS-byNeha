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

### HTTP Methods
- HTTP GET : When you want to get some data from the server
- HTTP POST : When you want send and mutate some data in server(eg forms, signup)

- HTTP PUT : Requires sending the entire updated resource, even if only a few fields have changed, Can be thought of as "update and replace" (eg, Updating a user's profile with new name, email, and address using PUT would require sending all three fields, even if only the name changed.)

- HTTP PATCH : - Updates only the specified fields, leaving others unchanged, Only requires sending the changed fields, Can be thought of as "update and merge" (eg,  Updating a user's profile with only a new name using PATCH would only require sending the new name, leaving the email and address unchanged.)

- HTTP DELETE : deleting data (eg, delete account)


## Express Framework
- In NodeJs code becomes confusing, have to write code for each url, method, have to write everything from scratch
- Express solves this problem
- Clean Code
- without http creates server
- but internally http is used


### Versioning
- Current Express version : ^5.3.0
- last part -> 0 -> Minor Fix (optional)
- middle part -> 3 -> Security Fix (Recommended Bug Fix)
- First part -> Major & breaking update
- carrot symbol "^" -> ^4 means keep 4 version as its dont change it  but 2nd and 3rd no can be updated
- squigly line "~" -> ~5.3(keep both same) dont change 1st and 2nd nos but last can be updated


### REST API
- Follows Client-Server Architecture
- Respect HTTP methods
- A RESTful API enables communication between clients and servers over HTTP using methods like GET, POST, PUT, and DELETE, typically exchanging data in JSON format.

- An API is a communication interface, while a RESTful API is an API that follows REST principles and uses HTTP methods.


### Building REST API - JSON
- GET /users - List all users in HTML
- GET /api/users - List all users in JSON 
- GET /users/1 - Get the user with ID 1
- GET /users/2 - Get the user with ID 2
- POST /users - Create new user
- PATCH /users/1 - Edit the user with ID 1
- DELETE /users/1 - Delete the user with ID 1
- Dynamic Path Parameter : GET /users/:id

 
### Middleware 
- r functions
- Processes Request
- runs during the request–response cycle and can modify req/res
- checks everything safe
- forwards req to serevr
- servers ends data to client
- if middleware identified there something odd with client it reverts back request
- Middleware functions can perform the following tasks:
 * Execute any code.
 * Modify the request and response objects.
 * End the request-response cycle.
 * Pass control to the next middleware function.

- app.use((req, res, next) => {
  console.log('Time:', Date.now());
  next();});
- req is taken, holds response, next calls next middleware/route
- always call "next()" it calls next route witgout it it only holds response

- app.use(express.urlencoded({ extended: false }));
- Built-in Middleware
- reads data sent from an HTML form and makes it available inside req.body

### Headers
- Additional information(meta data) on packets
- data about req and res
- info may be IP adddress, content type, method, path, lang, etc
- Custom header : res.setHeader("X-MyName", "Neha Sharma")
- always add X to custom headers
- Middlewares looks for Headers for Parsing