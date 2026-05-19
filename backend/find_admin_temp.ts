import mongoose from 'mongoose';
import User from './src/models/User';

async function findAdmin() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  const admin = await User.findOne({ role: 'Admin' });
  if (admin) {
    console.log('---ADMIN_FOUND---');
    console.log(admin.email);
  } else {
    console.log('---NO_ADMIN---');
  }
  process.exit();
}

findAdmin();
