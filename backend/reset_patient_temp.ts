import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User';

async function resetPatientPassword() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('patient123', salt);
  
  const result = await User.updateOne(
    { email: 'nuuuaaa@gmail.com' },
    { passwordHash: hashedPassword }
  );
  
  if (result.modifiedCount > 0) {
    console.log('---PATIENT_PASSWORD_RESET_SUCCESS---');
  } else {
    console.log('---PATIENT_NOT_FOUND---');
  }
  process.exit();
}

resetPatientPassword();
