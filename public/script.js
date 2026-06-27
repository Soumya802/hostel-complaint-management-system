const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";

// ================= REGISTER =================

async function registerStudent() {

    const student = {
        name: document.getElementById("name").value,
        rollNo: document.getElementById("rollNo").value,
        hostel: document.getElementById("hostel").value,
        roomNo: document.getElementById("roomNo").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    const response = await fetch("/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    const data = await response.json();

    alert(data.message);

    if (data.success) {
        window.location.href = "login.html";
    }

}

// ================= LOGIN =================

async function loginStudent() {

    const student = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    const response = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    const data = await response.json();

    alert(data.message);

    if (data.success) {

        localStorage.setItem("student", JSON.stringify(data.student));

        window.location.href = "student.html";

    }

}

// ================= SUBMIT COMPLAINT =================

async function submitComplaint() {

    const student = JSON.parse(localStorage.getItem("student"));

    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();

    if (category === "" || description === "") {

        alert("Please fill all the fields.");

        return;

    }

    const complaint = {

        studentName: student.name,
        studentEmail: student.email,
        hostel: student.hostel,
        roomNo: student.roomNo,
        category: category,
        description: description

    };

    const response = await fetch("/submit-complaint", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(complaint)

    });

    const data = await response.json();

    alert(data.message);

    document.getElementById("category").value = "";
    document.getElementById("description").value = "";

    await loadComplaints();

}

// ================= LOAD STUDENT COMPLAINTS =================

async function loadComplaints() {

    const student = JSON.parse(localStorage.getItem("student"));

    document.getElementById("welcome").innerHTML =
        "Welcome, " + student.name;

    document.getElementById("studentInfo").innerHTML =
        student.hostel + " | Room " + student.roomNo;

    const response = await fetch("/my-complaints/" + student.email);

    const complaints = await response.json();

    if (complaints.length === 0) {

        document.getElementById("complaints").innerHTML =
            "<p>No complaints submitted yet.</p>";

        return;

    }

    let output = "";

    complaints.forEach(c => {

        let statusClass = "";

        if (c.status === "Pending") {

            statusClass = "pending";

        }

        else if (c.status === "In Progress") {

            statusClass = "progress";

        }

        else {

            statusClass = "resolved";

        }

        output += `

        <div class="card">

            <h3>${c.category}</h3>

            <p>${c.description}</p>

            <small>
                Submitted on:
                ${new Date(c.createdAt).toLocaleDateString()}
            </small>

            <br><br>

            <p>

                <strong>Status:</strong>

                <span class="${statusClass}">
                    ${c.status}
                </span>

            </p>

        </div>

        `;

    });

    document.getElementById("complaints").innerHTML = output;

}

// ================= ADMIN LOGIN =================

function adminLogin() {

    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {

        window.location.href = "admin-dashboard.html";

    }

    else {

        alert("Invalid Admin Credentials");

    }

}

// ================= ADMIN DASHBOARD =================

async function loadAllComplaints() {

    const response = await fetch("/all-complaints");

    const complaints = await response.json();

    if (complaints.length === 0) {

        document.getElementById("complaintTable").innerHTML = `

            <tr>

                <td colspan="7">

                    No complaints found.

                </td>

            </tr>

        `;

        return;

    }

    let output = "";

    complaints.forEach(c => {

        let statusClass = "";

        if (c.status === "Pending") {

            statusClass = "pending";

        }

        else if (c.status === "In Progress") {

            statusClass = "progress";

        }

        else {

            statusClass = "resolved";

        }

        output += `

        <tr>

            <td>${c.studentName}</td>

            <td>${c.hostel}</td>

            <td>${c.roomNo}</td>

            <td>${c.category}</td>

            <td>${new Date(c.createdAt).toLocaleDateString()}</td>

            <td>

                <span class="${statusClass}">
                    ${c.status}
                </span>

            </td>

            <td>

                <select onchange="updateStatus('${c._id}', this.value)">

                    <option value="">Change Status</option>

                    <option value="Pending">Pending</option>

                    <option value="In Progress">In Progress</option>

                    <option value="Resolved">Resolved</option>

                </select>

            </td>

        </tr>

        `;

    });

    document.getElementById("complaintTable").innerHTML = output;

}

// ================= UPDATE STATUS =================

async function updateStatus(id, status) {

    if (status === "") return;

    await fetch("/update-status/" + id, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            status: status

        })

    });

    await loadAllComplaints();

}

// ================= LOGOUT =================

function logoutStudent() {

    if (confirm("Are you sure you want to logout?")) {

        localStorage.removeItem("student");

        window.location.href = "login.html";

    }

}

function logoutAdmin() {

    if (confirm("Are you sure you want to logout?")) {

        window.location.href = "admin.html";

    }

}

// ================= PAGE LOAD =================

if (window.location.pathname.includes("student.html")) {

    loadComplaints();

}

if (window.location.pathname.includes("admin-dashboard.html")) {

    loadAllComplaints();

}