const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const cors = require("cors");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);


// Home Route
app.get("/", (req, res) => {
    res.send("API Running Successfully");
});


// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// Server
app.listen(8000, () => {
    console.log("Server Running on Port 8000");
});