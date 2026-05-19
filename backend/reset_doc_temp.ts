import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User';

async function resetDoctorPassword() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('doctor123', salt);
  
  const result = await User.updateOne(
    { email: 'asassasa7878@gmail.com' },
    { password: hashedPassword }
  );
  
  if (result.modifiedCount > 0) {
    console.log('---PASSWORD_RESET_SUCCESS---');
  } else {
    console.log('---USER_NOT_FOUND---');
  }
  process.exit();
}

resetDoctorPassword();
