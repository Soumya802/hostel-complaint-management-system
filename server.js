const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns = require("dns");
require("dotenv").config();

const Student = require("./models/Student");
const Complaint = require("./models/Complaint");

// Fix MongoDB DNS issue
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static("public"));


// ================= HOME =================

app.get("/", (req, res) => {
    res.send("Hostel Complaint Management System Running...");
});


// ================= REGISTER =================

app.post("/register", async (req, res) => {

    try {
        const existingStudent = await Student.findOne({
            email: req.body.email
        });

        if (existingStudent) {
            return res.json({
            success: false,
            message: "Email already registered"
            });
        }

        const student = new Student({

            name: req.body.name,
            rollNo: req.body.rollNo,
            hostel: req.body.hostel,
            roomNo: req.body.roomNo,
            email: req.body.email,
            password: req.body.password

        });

        await student.save();

        res.json({
            success: true,
            message: "Registration Successful"
        });

    } catch (err) {

        console.log(err);

        res.json({
            success: false,
            message: "Registration Failed"
        });

    }

});


// ================= LOGIN =================

app.post("/login", async (req, res) => {

    try {

        const student = await Student.findOne({

            email: req.body.email,
            password: req.body.password

        });

        if (!student) {

            return res.json({

                success: false,
                message: "Invalid Email or Password"

            });

        }

        res.json({

            success: true,
            message: "Login Successful",
            student

        });

    } catch (err) {

        console.log(err);

        res.json({

            success: false,
            message: "Login Failed"

        });

    }

});


// ================= SUBMIT COMPLAINT =================

app.post("/submit-complaint", async (req, res) => {

    try {

        const complaint = new Complaint(req.body);

        await complaint.save();

        res.json({

            success: true,
            message: "Complaint Submitted"

        });

    } catch (err) {

        console.log(err);

        res.json({

            success: false,
            message: "Unable to Submit Complaint"

        });

    }

});


// ================= GET MY COMPLAINTS =================

app.get("/my-complaints/:email", async (req, res) => {

    const complaints = await Complaint.find({

        studentEmail: req.params.email

    });

    res.json(complaints);

});


// ================= GET ALL COMPLAINTS =================

app.get("/all-complaints", async (req, res) => {

    const complaints = await Complaint.find();

    res.json(complaints);

});


// ================= UPDATE STATUS =================

app.put("/update-status/:id", async (req, res) => {

    await Complaint.findByIdAndUpdate(

        req.params.id,

        {

            status: req.body.status

        }

    );

    res.json({

        message: "Status Updated"

    });

});


// ================= DATABASE =================

mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log("MongoDB Connected");

})
.catch(err => console.log(err));


// ================= SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server Running on http://localhost:${PORT}`);

});