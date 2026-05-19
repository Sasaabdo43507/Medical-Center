import mongoose from 'mongoose';
import User from './src/models/User';

async function listAllUsers() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  const users = await User.find({}, 'firstName lastName email role');
  console.log('---DATABASE_USERS_LIST---');
  users.forEach(u => {
    console.log(`${u.role}: ${u.firstName} ${u.lastName} (${u.email})`);
  });
  process.exit();
}

listAllUsers();
