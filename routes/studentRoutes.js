// // routes/studentRoutes.js
// const express = require("express");
// const router = express.Router();
// const {
//   addStudent,
//   getStudents,
//   getStudent,
//   updateStudent,
//   deleteStudent,
// } = require("../controllers/studentController");

// router.post("/", addStudent);
// router.get("/", getStudents);
// router.get("/:id", getStudent);
// router.put("/:id", updateStudent);
// router.delete("/:id", deleteStudent);

// module.exports = router;

import express from "express";
import {
  addStudent,
  getStudents,
  getStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/", addStudent);
router.get("/", getStudents);
router.get("/:id", getStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;
