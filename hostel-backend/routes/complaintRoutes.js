const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");
const { protect } = require("../middleware/authMiddleware");
// CREATE COMPLAINT
router.post("/", protect, async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);

    const { title, roomNumber, description, category, priority } = req.body;

    if (!title || !roomNumber) {
      return res.status(400).json({
        message: "Title and Room Number are required"
      });
    }

    const complaint = await Complaint.create({
      title,
      roomNumber,
      description,
      category,
      priority,
      user: req.user.id
    });

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint
    });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;