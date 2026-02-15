# Quick Setup Guide for Windows

## Step 1: Install Dependencies

Option A - Using batch file (Recommended):
```cmd
setup.bat
```

Option B - Manual installation:
```cmd
cd backend
npm install
cd ..
cd frontend
npm install
cd ..
```

## Step 2: Setup MongoDB

Install MongoDB Community Edition from: https://www.mongodb.com/try/download/community

Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

## Step 3: Configure Backend

1. Go to `backend` folder
2. Copy `.env.example` to `.env`
3. Edit `.env` file with your settings:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/homeservice
JWT_SECRET=mySecretKey123456
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
FRONTEND_URL=http://localhost:3000
```

### Gmail Setup for OTP:
1. Go to Google Account Settings
2. Enable 2-Step Verification
3. Go to App Passwords
4. Generate password for "Mail"
5. Use that password in EMAIL_PASS

## Step 4: Add Sample Data

### Create Admin User:
1. Open MongoDB Compass or Mongo Shell
2. Connect to your database
3. Run this command (after hashing password with bcrypt):

```javascript
db.users.insertOne({
  name: "Admin",
  email: "admin@homeservice.com",
  password: "$2a$10$8K1p/a0dL3.I8.F/rU4HO.fGkxKq5YkSZjD5L3nZ8K1p/a0dL3.I8", // password: admin123
  phone: "1234567890",
  role: "admin",
  isVerified: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

### Add Sample Services:
```javascript
db.services.insertMany([
  {
    name: "Plumbing Service",
    description: "Professional plumbing services for your home",
    category: "Plumbing",
    price: 500,
    duration: "1-2 hours",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Electrical Repair",
    description: "Expert electrical repair and maintenance",
    category: "Electrical",
    price: 600,
    duration: "1-2 hours",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "House Cleaning",
    description: "Complete house cleaning service",
    category: "Cleaning",
    price: 800,
    duration: "2-3 hours",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "AC Repair",
    description: "Air conditioning repair and maintenance",
    category: "AC Service",
    price: 700,
    duration: "1-2 hours",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Carpentry Work",
    description: "Professional carpentry services",
    category: "Carpentry",
    price: 900,
    duration: "2-4 hours",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
])
```

## Step 5: Start the Application

Option A - Using batch file (Recommended):
```cmd
start-dev.bat
```

Option B - Manual start (open 2 separate terminals):

Terminal 1 (Backend):
```cmd
cd backend
npm run dev
```

Terminal 2 (Frontend):
```cmd
cd frontend
npm start
```

## Step 6: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Default Login Credentials

Admin:
- Email: admin@homeservice.com
- Password: admin123

## Testing the Application

1. Register a new user
2. Check email for OTP
3. Verify OTP and login
4. Browse services
5. Book a service
6. Login as admin to confirm bookings

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check connection string in .env

### Email Not Sending
- Verify Gmail credentials
- Use App Password, not regular password
- Check internet connection

### Port Already in Use
- Change PORT in backend/.env
- Or kill the process using that port

### npm install errors
- Delete node_modules folders
- Delete package-lock.json files
- Run npm install again

## Project Structure

```
HomeServiceSystem/
├── backend/           # Node.js API
├── frontend/          # React App
├── setup.bat          # Setup script
├── start-dev.bat      # Start script
└── README.md          # Documentation
```

## Need Help?

Check the main README.md for detailed API documentation and features.
