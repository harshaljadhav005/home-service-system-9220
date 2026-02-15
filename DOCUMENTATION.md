# Home Service System - Complete Documentation

## Project Overview
A full-stack MERN (MongoDB, Express, React, Node.js) application for home service booking with user authentication, payment integration, and admin dashboard.

## Table of Contents
1. [Project Structure](#project-structure)
2. [Technologies Used](#technologies-used)
3. [Features](#features)
4. [Installation Guide](#installation-guide)
5. [API Documentation](#api-documentation)
6. [Database Schema](#database-schema)
7. [Code Files](#code-files)

---

## Project Structure

```
HomeServiceSystem/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Service.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── services.js
│   │   ├── bookings.js
│   │   ├── admin.js
│   │   └── payment.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── email.js
│   ├── scripts/
│   │   ├── createAdmin.js
│   │   ├── addServices.js
│   │   └── verifyUser.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   ├── RazorpayPayment.js
│   │   │   └── GPayQR.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Services.js
│   │   │   ├── BookService.js
│   │   │   ├── MyBookings.js
│   │   │   ├── Profile.js
│   │   │   ├── About.js
│   │   │   └── admin/
│   │   │       ├── Dashboard.js
│   │   │       ├── Users.js
│   │   │       └── Bookings.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

---

## Technologies Used

### Backend
- Node.js v20.17.0
- Express.js v4.18.2
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Nodemailer for email
- Razorpay for payments

### Frontend
- React v18.2.0
- React Router v6
- Axios for API calls
- Context API for state management

---

## Features

### User Features
1. User Registration with OTP Email Verification
2. User Login with JWT Authentication
3. Browse Services with Search & Filters
4. Book Services with Date/Time Selection
5. Multiple Payment Options (COD, GPay QR, Razorpay)
6. View Booking History
7. Cancel Pending Bookings
8. User Profile Management

### Admin Features
1. Admin Dashboard with Statistics
2. View All Users
3. View All Bookings
4. Confirm Bookings
5. Email Notifications

---

## Installation Guide

See SETUP_GUIDE.md and WINDOWS_SETUP.md for detailed instructions.

---

## API Documentation

See API_DOCUMENTATION.md for complete API reference.

---

## Database Schema

See DATABASE_SCHEMA.md for complete schema details.

---

## Code Files

All code files are available in the repository. For specific file contents, see:
- BACKEND_CODE.md - All backend code
- FRONTEND_CODE.md - All frontend code
