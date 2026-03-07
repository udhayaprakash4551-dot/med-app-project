const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

// SIGNUP API
app.post("/api/signup", (req, res) => {
    const { name, email, phone, password } = req.body;

    const userExists = users.find(u => u.email === email);

    if (userExists) {
        return res.json({ success: false, message: "User already exists" });
    }

    const user = { name, email, phone, password };
    users.push(user);

    res.json({ success: true, message: "Signup successful" });
});

// LOGIN API
app.post("/api/login", (req, res) => {

    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.json({ success: false, message: "Invalid login" });
    }

    res.json({
        success: true,
        user: {
            name: user.name,
            email: user.email,
            phone: user.phone
        }
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});