import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User';

async function seed() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  await User.findOneAndDelete({ email: 'reception@medicare.com' });
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('12345678', salt);
  await User.create({
    firstName: 'Reception',
    lastName: 'Staff',
    email: 'reception@medicare.com',
    passwordHash,
    role: 'Receptionist',
    phone: '0123456789'
  });
  console.log('---RECEPTIONIST_READY---');
  process.exit();
}
seed();
