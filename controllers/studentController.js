// // controllers/studentController.js
// const Student = require("../models/Student");

// // Create a student
// exports.addStudent = async (req, res) => {
//   try {
//     const { name, roll, class: className } = req.body;
//     if (!name || !roll || !className) {
//       return res
//         .status(400)
//         .json({ error: "name, roll and class are required" });
//     }
//     // create and return
//     const student = await Student.create(req.body);
//     res.status(201).json(student);
//   } catch (error) {
//     if (error.code === 11000) {
//       return res.status(400).json({ error: "Roll number already exists" });
//     }
//     res.status(500).json({ error: error.message });
//   }
// };

// // Get all students with optional pagination & search
// exports.getStudents = async (req, res) => {
//   try {
//     const { page = 1, limit = 10, q } = req.query;
//     const query = {};
//     if (q) {
//       // text-like search on name, roll (as string), class
//       query.$or = [
//         { name: { $regex: q, $options: "i" } },
//         { class: { $regex: q, $options: "i" } },
//         { roll: isNaN(Number(q)) ? -999999 : Number(q) }, // exact numeric match if q is number
//       ];
//     }

//     const students = await Student.find(query)
//       .skip((page - 1) * limit)
//       .limit(Number(limit))
//       .sort({ createdAt: -1 });

//     const total = await Student.countDocuments(query);

//     res.json({
//       data: students,
//       meta: {
//         total,
//         page: Number(page),
//         pages: Math.ceil(total / limit),
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // Get single student
// exports.getStudent = async (req, res) => {
//   try {
//     const student = await Student.findById(req.params.id);
//     if (!student) return res.status(404).json({ error: "Student not found" });
//     res.json(student);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // Update student
// exports.updateStudent = async (req, res) => {
//   try {
//     const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });
//     if (!student) return res.status(404).json({ error: "Student not found" });
//     res.json(student);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // Delete student
// exports.deleteStudent = async (req, res) => {
//   try {
//     const student = await Student.findByIdAndDelete(req.params.id);
//     if (!student) return res.status(404).json({ error: "Student not found" });
//     res.json({ message: "Student removed" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

import Student from "../models/Student.js";

// Create a student
export const addStudent = async (req, res) => {
  try {
    const { name, roll, class: className } = req.body;

    if (!name || !roll || !className) {
      return res
        .status(400)
        .json({ error: "name, roll and class are required" });
    }

    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Roll number already exists" });
    }
    res.status(500).json({ error: error.message });
  }
};

// Get all students (+ search + pagination)
export const getStudents = async (req, res) => {
  try {
    const { page = 1, limit = 10, q } = req.query;
    const query = {};

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: "i" } },
        { class: { $regex: q, $options: "i" } },
        { roll: isNaN(Number(q)) ? -999999 : Number(q) },
      ];
    }

    const students = await Student.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Student.countDocuments(query);

    res.json({
      data: students,
      meta: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single student
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student removed" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
