
const express = require("express");

const router = express.Router();

const Student = require("../models/Student");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// CREATE - Add New Student (Admin Only)
router.post("/", protect, adminOnly, async (req, res) => {
    try {
        const student = new Student(req.body);

        const savedStudent = await student.save();

        res.status(201).json({
            message: "Student Added Successfully",
            student: savedStudent
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// READ - Get All Students (Logged-in Users)
router.get("/", protect, async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// READ - Get Student By ID (Logged-in Users)
router.get("/:id", protect, async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// UPDATE - Modify Student (Admin Only)
router.put("/:id", protect, adminOnly, async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Updated Successfully",
            student: updatedStudent
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE - Remove Student (Admin Only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Deleted Successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;
