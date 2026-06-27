const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({

    studentName: String,

    studentEmail: String,

    hostel: String,

    roomNo: String,

    category: String,

    description: String,

    status: {
        type: String,
        default: "Pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Complaint", complaintSchema);