import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User';

async function debugDoctor() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  const user = await User.findOne({ email: 'asassasa7878@gmail.com' });
  console.log('---DEBUG_INFO---');
  if (user) {
    console.log('User Found: ' + user.email);
    console.log('Role: ' + user.role);
    
    // Create a NEW 100% clean doctor account just in case
    const salt = await bcrypt.genSalt(10);
    const pass = await bcrypt.hash('doc123', salt);
    await User.findOneAndUpdate(
      { email: 'doctor@test.com' },
      { 
        firstName: 'Test', 
        lastName: 'Doctor', 
        email: 'doctor@test.com', 
        password: pass, 
        role: 'Doctor' 
      },
      { upsert: true }
    );
    console.log('New Clean Account Created: doctor@test.com / doc123');
  } else {
    console.log('User NOT found with that exact email.');
  }
  process.exit();
}

debugDoctor();
