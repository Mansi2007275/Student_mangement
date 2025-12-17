// // server.js
// import express from "express";

// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import studentRoutes from "./routes/studentRoutes.js";
// dotenv.config();
// const express = require("express");
// const connectDB = require("./config/db");

// const app = express();

// // middleware
// app.use(express.json());

// // connect to DB
// connectDB();

// // routes
// app.use("/api/students", require("./routes/studentRoutes"));

// // simple health route
// app.get("/", (req, res) => res.send("Student Management API is running"));

// // error handler (simple)
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ error: "Server error" });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();

// middleware
app.use(express.json());

// connect to DB
connectDB();

// routes
app.use("/api/students", studentRoutes);

// simple health route
app.get("/", (req, res) => res.send("Student Management API is running"));

// error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
