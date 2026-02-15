# Home Service System - Final Year Project

A full-stack home service booking system with user and admin panels, built with React.js and Node.js.

## Features

### User Features
- User registration with OTP email verification
- Login with JWT authentication
- Browse available services
- Book services with date and time selection
- Multiple payment options (COD & GPay)
- View booking history
- Responsive design

### Admin Features
- Admin dashboard with statistics
- View all registered users
- View all bookings
- Confirm bookings
- Email notifications on booking confirmation

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Nodemailer (Email OTP)
- Bcrypt.js

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Gmail account for sending emails

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in backend folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/homeservice
JWT_SECRET=your_jwt_secret_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
FRONTEND_URL=http://localhost:3000
```

4. For Gmail, enable 2-factor authentication and create an App Password:
   - Go to Google Account Settings
   - Security > 2-Step Verification
   - App passwords > Generate new password
   - Use this password in EMAIL_PASS

5. Start the backend server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

Frontend will run on http://localhost:3000

## Database Setup

The application will automatically create collections when you start using it. However, you need to:

1. Create an admin user manually in MongoDB:
```javascript
// Connect to MongoDB and run:
db.users.insertOne({
  name: "Admin",
  email: "admin@homeservice.com",
  password: "$2a$10$YourHashedPasswordHere", // Use bcrypt to hash
  phone: "1234567890",
  role: "admin",
  isVerified: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or register normally and update the role to 'admin' in MongoDB.

2. Add some sample services:
```javascript
db.services.insertMany([
  {
    name: "Plumbing Service",
    description: "Professional plumbing services for your home",
    category: "Plumbing",
    price: 500,
    duration: "1-2 hours",
    isActive: true
  },
  {
    name: "Electrical Repair",
    description: "Expert electrical repair and maintenance",
    category: "Electrical",
    price: 600,
    duration: "1-2 hours",
    isActive: true
  },
  {
    name: "House Cleaning",
    description: "Complete house cleaning service",
    category: "Cleaning",
    price: 800,
    duration: "2-3 hours",
    isActive: true
  }
])
```

## Usage

### User Flow
1. Register with email, name, phone, and password
2. Verify email with OTP sent to your inbox
3. Login with credentials
4. Browse services
5. Book a service by selecting date, time, and payment method
6. View booking status in "My Bookings"

### Admin Flow
1. Login with admin credentials
2. View dashboard statistics
3. Manage users in "Users" section
4. View and confirm bookings in "Bookings" section
5. Users receive email confirmation when booking is confirmed

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/verify-otp` - Verify OTP
- POST `/api/auth/login` - User login

### Services
- GET `/api/services` - Get all services
- GET `/api/services/:id` - Get service by ID
- POST `/api/services` - Create service (Admin)
- PUT `/api/services/:id` - Update service (Admin)
- DELETE `/api/services/:id` - Delete service (Admin)

### Bookings
- POST `/api/bookings` - Create booking
- GET `/api/bookings/my-bookings` - Get user bookings
- PATCH `/api/bookings/:id/payment` - Update payment status

### Admin
- GET `/api/admin/users` - Get all users
- GET `/api/admin/bookings` - Get all bookings
- PATCH `/api/admin/bookings/:id/confirm` - Confirm booking
- GET `/api/admin/stats` - Get dashboard statistics

## Project Structure

```
home-service-system/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Service.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── services.js
│   │   ├── bookings.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── email.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Services.js
│   │   │   ├── BookService.js
│   │   │   ├── MyBookings.js
│   │   │   ├── About.js
│   │   │   └── admin/
│   │   │       ├── Dashboard.js
│   │   │       ├── Users.js
│   │   │       └── Bookings.js
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Future Enhancements

- Service provider management
- Rating and review system
- Real-time notifications
- Payment gateway integration (Razorpay/Stripe)
- Service provider tracking
- Advanced search and filters
- Mobile app version

## Troubleshooting

### Email not sending
- Verify Gmail credentials
- Check if 2FA is enabled
- Use App Password instead of regular password
- Check firewall/antivirus settings

### MongoDB connection error
- Ensure MongoDB is running
- Check connection string in .env
- Verify network connectivity

### Port already in use
- Change PORT in backend .env file
- Kill process using the port

## License

This project is created for educational purposes as a final year college project.

## Contact

For any queries, contact: support@homeservice.com
