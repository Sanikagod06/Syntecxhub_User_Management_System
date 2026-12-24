
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());    

connectDB();
app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});

// User Routes

console.log("USER ROUTES:", require("./routes/userRoutes").stack.map(r => r.route?.path));
app.use("/api/users", require("./routes/userRoutes"));


console.log("USER ROUTES LOADED");

app.get("/", (req, res) => {
    res.send("User Management API is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
