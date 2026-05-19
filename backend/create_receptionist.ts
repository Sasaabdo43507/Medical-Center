import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User';

async function createReceptionist() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  const exists = await User.findOne({ email: 'reception@medicare.com' });
  if (!exists) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('12345678', salt);
    await User.create({
      firstName: 'Reception',
      lastName: 'Staff',
      email: 'reception@medicare.com',
      passwordHash,
      role: 'Receptionist'
    });
    console.log('---RECEPTIONIST_CREATED---');
  } else {
    console.log('Receptionist already exists.');
  }
  process.exit();
}
createReceptionist();
