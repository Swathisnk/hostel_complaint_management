const Complaint = require("../models/Complaint");


// Student → Submit Complaint
exports.createComplaint = async (req, res) => {
  try {
    const { category, description, priority } = req.body;

    const complaint = await Complaint.create({
      user: req.user._id,
      category,
      description,
      priority
    });

    res.status(201).json(complaint);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Student → View Own Complaints
exports.getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user._id });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Admin → View All Complaints
exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().populate("user", "name email");
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Admin → Update Status
exports.updateComplaintStatus = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    complaint.status = req.body.status || complaint.status;
    await complaint.save();

    res.json(complaint);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};