const mongoose = require('mongoose');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  role: String,
  isVerified: Boolean
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

async function verifyUser() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Verify the user
    const result = await User.updateOne(
      { email: 'kokaresourabh9@gmail.com' },
      { isVerified: true }
    );

    if (result.modifiedCount > 0) {
      console.log('✅ User verified successfully!');
      console.log('You can now login with: kokaresourabh9@gmail.com');
    } else {
      console.log('❌ User not found or already verified');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

verifyUser();
