const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Import routes
const donorRoutes = require("./routes/donorRoutes");
app.use("/donors", donorRoutes);

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/blooddonor")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});