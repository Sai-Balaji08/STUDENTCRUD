
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Database Connection
connectDB();

// Default Route
app.get("/", (req, res) => {
  res.send("Student CRUD REST API is Running");
});

// Authentication Routes
app.use("/api/auth", require("./routes/authRoutes"));

// Student Routes
app.use("/api/students", require("./routes/studentRoutes"));

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
