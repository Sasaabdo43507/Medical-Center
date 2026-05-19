import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Define the User schema directly here to avoid import issues in the script
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['Patient', 'Doctor', 'Admin'], default: 'Patient' },
  phone: { type: String, required: true },
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

const seedAdmin = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect('mongodb://127.0.0.1:27017/medicare');
    
    const existingAdmin = await User.findOne({ email: 'admin@medicare.com' });
    if (existingAdmin) {
      console.log('Admin already exists!');
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('12345678', salt);
    
    await User.create({
      firstName: 'Super',
      lastName: 'Admin',
      email: 'admin@medicare.com',
      passwordHash,
      role: 'Admin',
      phone: '01000000000'
    });
    
    console.log('=========================================');
    console.log('Admin user created successfully!');
    console.log('Email: admin@medicare.com');
    console.log('Password: 12345678');
    console.log('=========================================');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
};
seedAdmin();
