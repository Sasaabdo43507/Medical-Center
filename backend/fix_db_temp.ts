import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User';

async function fixDoctorPassword() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('doctor123', salt);
  
  // Notice: Updating passwordHash instead of password
  const result = await User.updateOne(
    { email: 'asassasa7878@gmail.com' },
    { passwordHash: hashedPassword }
  );
  
  // Also fix the test account
  const testPass = await bcrypt.hash('doc123', salt);
  await User.updateOne(
    { email: 'doctor@test.com' },
    { passwordHash: testPass }
  );

  console.log('---DATABASE_FIX_SUCCESS---');
  process.exit();
}

fixDoctorPassword();
