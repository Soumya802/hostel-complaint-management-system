# 🏠 Hostel Complaint Management System

A full-stack web application that allows students to report hostel maintenance issues and enables hostel administrators to manage and resolve complaints efficiently.

---

## 📌 Project Overview

Managing hostel complaints manually can be slow and difficult to track. This application provides a centralized platform where students can submit complaints, monitor their status, and hostel administrators can update complaint progress.

---

## ✨ Features

### 👨‍🎓 Student

- Student Registration
- Student Login
- Submit Hostel Complaints
- View Submitted Complaints
- Track Complaint Status
- Logout

### 🛠 Admin

- Admin Login
- View All Complaints
- Update Complaint Status
- Logout

---

## 🛠 Tech Stack

### Frontend

- HTML
- CSS
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

---

## 📂 Folder Structure

```
hostel-complaint-management-system
│
├── models
│   ├── Student.js
│   └── Complaint.js
│
├── public
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── student.html
│   ├── admin.html
│   ├── admin-dashboard.html
│   ├── script.js
│   └── style.css
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

## 🚀 Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the server

```bash
npm run dev
```

Open

```
http://localhost:5000
```

---

## 👨‍💻 Admin Credentials

Email

```
admin@gmail.com
```

Password

```
admin123
```

---

## 📷 Screenshots

Add screenshots of:

- Home Page
- Student Registration
- Student Login
- Student Dashboard
- Admin Dashboard

---

## 🔮 Future Improvements

- Email Notifications
- Search & Filter Complaints
- JWT Authentication
- Profile Management
- Complaint Priority Levels

---

## 👨‍🎓 Developed By

Soumya Kumari