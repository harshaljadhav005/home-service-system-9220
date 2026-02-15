# Windows Setup Guide - Home Service System

## Prerequisites

1. **Node.js** - Download from https://nodejs.org/ (LTS version recommended)
2. **MongoDB** - Choose one option:
   - **Option A**: MongoDB Community Edition - https://www.mongodb.com/try/download/community
   - **Option B**: MongoDB Atlas (Cloud) - https://www.mongodb.com/cloud/atlas (Free tier available)

## Step-by-Step Setup

### 1. Install Dependencies

Both frontend and backend dependencies should already be installed. If not, run:

```cmd
cd backend
npm install
cd ..
cd frontend
npm install
cd ..
```

### 2. Setup MongoDB

#### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. MongoDB will run automatically on `mongodb://localhost:27017`
3. No additional configuration needed

#### Option B: MongoDB Atlas (Cloud)
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster (free tier)
3. Get connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/homeservice`)
4. Update `backend/.env` with your connection string

### 3. Configure Email for OTP

1. Open `backend/.env` file
2. Update these fields:

```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
```

#### How to get Gmail App Password:
1. Go to https://myaccount.google.com/
2. Click "Security" in left menu
3. Enable "2-Step Verification" if not already enabled
4. Go back to Security page
5. Click "App passwords" (you'll see this after enabling 2FA)
6. Select "Mail" and "Windows Computer"
7. Click "Generate"
8. Copy the 16-character password
9. Paste it in `EMAIL_PASS` in `.env` file (no spaces)

### 4. Setup Database (Admin & Services)

Open PowerShell in the project root and run:

```powershell
# Create admin user
cd backend
npm run create-admin

# Add sample services
npm run add-services

# Or do both at once
npm run setup-db
```

This will create:
- Admin user (email: admin@homeservice.com, password: admin123)
- 8 sample services

### 5. Start the Application

#### Option A: Using batch file (Easiest)
Double-click `start-dev.bat` or run:
```cmd
start-dev.bat
```

#### Option B: Manual start
Open TWO separate PowerShell windows:

**Window 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Window 2 - Frontend:**
```powershell
cd frontend
npm start
```

### 6. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Default Login Credentials

### Admin Account
- Email: `admin@homeservice.com`
- Password: `admin123`

### Test User
You need to register a new user through the application.

## Testing the Application

### As User:
1. Go to http://localhost:3000
2. Click "Register"
3. Fill in your details
4. Check your email for OTP
5. Enter OTP to verify
6. Login with your credentials
7. Browse services
8. Book a service
9. View "My Bookings"

### As Admin:
1. Go to http://localhost:3000
2. Click "Login"
3. Use admin credentials
4. Access Dashboard to see statistics
5. View all users
6. View and confirm bookings

## Troubleshooting

### Issue: MongoDB connection error

**Solution:**
- Make sure MongoDB is running
- For local MongoDB: Check if MongoDB service is running in Windows Services
- For Atlas: Check your connection string and network access settings

### Issue: Email OTP not sending

**Solution:**
- Verify Gmail credentials in `.env`
- Make sure you're using App Password, not regular password
- Check if 2-Factor Authentication is enabled
- Check spam folder

### Issue: Port 3000 or 5000 already in use

**Solution:**
```powershell
# Find process using port
netstat -ano | findstr :3000
netstat -ano | findstr :5000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

Or change ports in:
- Backend: `backend/.env` (PORT=5000)
- Frontend: Create `frontend/.env` with `PORT=3001`

### Issue: npm install errors

**Solution:**
```powershell
# Delete node_modules and package-lock.json
cd backend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install

cd ../frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Issue: "nodemon: command not found"

**Solution:**
```powershell
cd backend
npm install -g nodemon
# Or use npm start instead of npm run dev
```

## Project URLs

- **Home Page**: http://localhost:3000/
- **Services**: http://localhost:3000/services
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Admin Dashboard**: http://localhost:3000/admin/dashboard
- **API Base**: http://localhost:5000/api

## Environment Variables Reference

### backend/.env
```env
PORT=5000                                          # Backend server port
MONGODB_URI=mongodb://localhost:27017/homeservice # MongoDB connection
JWT_SECRET=homeservice_secret_key_2024            # JWT secret key
EMAIL_USER=your_email@gmail.com                   # Gmail address
EMAIL_PASS=your_gmail_app_password                # Gmail app password
FRONTEND_URL=http://localhost:3000                # Frontend URL
```

## Database Collections

The application creates these collections automatically:
- `users` - User accounts (both users and admins)
- `services` - Available services
- `bookings` - Service bookings

## Features Checklist

✅ User Registration with OTP
✅ Email Verification
✅ User Login
✅ Browse Services
✅ Book Services
✅ Payment Method Selection (COD/GPay)
✅ View Booking History
✅ Admin Dashboard
✅ View All Users
✅ View All Bookings
✅ Confirm Bookings
✅ Email Notifications

## Next Steps for Your Project

1. **Customize Services**: Add more services relevant to your area
2. **Styling**: Customize colors and design in CSS files
3. **Add Images**: Add service images in the services
4. **Payment Integration**: Integrate real payment gateway (Razorpay/Stripe)
5. **Documentation**: Add screenshots for your project report
6. **Testing**: Test all features thoroughly
7. **Deployment**: Deploy to Heroku/Vercel for live demo

## Need Help?

Check the main `README.md` for:
- Complete API documentation
- Project structure details
- Feature descriptions
- Future enhancements

## Tips for Presentation

1. Start MongoDB before demo
2. Have admin and user accounts ready
3. Show the complete user flow
4. Demonstrate admin features
5. Show email OTP verification
6. Explain the tech stack
7. Discuss security features (JWT, password hashing)

Good luck with your final year project! 🚀
