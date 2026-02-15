# Backend Code - Part 1

## 1. server.js

```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/payment', require('./routes/payment'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

## 2. backend/package.json

```json
{
  "name": "home-service-backend",
  "version": "1.0.0",
  "description": "Backend for Home Service System",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "create-admin": "node scripts/createAdmin.js",
    "add-services": "node scripts/addServices.js",
    "setup-db": "node scripts/createAdmin.js && node scripts/addServices.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "dotenv": "^16.0.3",
    "cors": "^2.8.5",
    "nodemailer": "^6.9.1",
    "razorpay": "^2.9.6"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

## 3. backend/.env

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/homeservice
JWT_SECRET=homeservice_secret_key_2024
EMAIL_USER=saurabhkokare909@gmail.com
EMAIL_PASS=yybgnbomijsfzfwd
FRONTEND_URL=http://localhost:3000
RAZORPAY_KEY_ID=rzp_test_SGOpLJVFElVodS
RAZORPAY_KEY_SECRET=u7SLUB5YkX4glX3t8dDRgo2G
```
