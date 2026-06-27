const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    rollNo: {
        type: String,
        required: true
    },

    hostel: {
        type: String,
        required: true
    },

    roomNo: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Student", studentSchema);