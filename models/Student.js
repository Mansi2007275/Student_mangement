// models/Student.js
const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema(
  {
    math: { type: Number, default: 0 },
    science: { type: Number, default: 0 },
    english: { type: Number, default: 0 },
  },
  { _id: false }
);

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    roll: { type: Number, required: true, unique: true },
    class: { type: String, required: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    marks: { type: marksSchema, default: () => ({}) },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Student", studentSchema);
