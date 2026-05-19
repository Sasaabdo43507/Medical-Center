import mongoose from 'mongoose';
const Service = mongoose.model('Service', new mongoose.Schema({
  name: String, price: Number, durationMinutes: Number, clinicId: mongoose.Schema.Types.ObjectId
}));

async function seed() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  await Service.deleteMany({}); // Clear old broken ones
  await Service.create([
    { name: 'Internal Medicine (كشف باطنة)', price: 300, durationMinutes: 20 },
    { name: 'Pediatrics (كشف أطفال)', price: 250, durationMinutes: 15 },
    { name: 'Orthopedics (كشف عظام)', price: 400, durationMinutes: 30 },
    { name: 'Cardiology (كشف قلب)', price: 500, durationMinutes: 30 }
  ]);
  console.log('---DB_SYNC_SUCCESS---');
  process.exit();
}
seed();
