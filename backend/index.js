const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 8000;

const users = require("./MOCK_DATA.json");


//Middleware - plugin
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    fs.appendFile("log.txt", `\n${Date.now()} - ${req.ip} - ${req.method} - ${req.path}` , (err, data) => {
        next();
    });
});

app.use((req, res, next) => {
  console.log("Hello from Middleware 2");
  next();
});

app.get("/users", (req, res) => {
    const html = `<ul>
    ${users.map(user => `<li>${user.first_name}</li>`).join("")}
    </ul>`
    return res.send(html);
})

//Routes
app.get("/api/users", (req, res) => {
    res.setHeader("X-MyName", "Neha Sharma")
    return res.json(users);
})

app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id === id);
    return res.json(user);
})

app.post("/api/users", (req, res) => {
    //Create new user
    const body = req.body;
    console.log("Body", body);
    users.push({ ...body, id: users.length + 1 });
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
        return res.json({ status: "success", id: users.length})
    });
})

app.patch("/api/users/:id", (req, res) => {
    //Edit user
    const id = Number(req.params.id);

    const body = req.body;

    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users[userIndex] = { ...users[userIndex], ...body };

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ message: "Error updating user" });
        }

        return res.json({ status: "success", updatedUser: users[userIndex] });
    });
});

app.delete("/api/users/:id", (req, res) => {
    //Delete user
    const id = Number(req.params.id);

    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users.splice(userIndex, 1);

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ message: "Error deleting user" });
        }

        return res.json({ status: "success", message: "User deleted successfully" });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})