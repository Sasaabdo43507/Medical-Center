import mongoose from 'mongoose';
async function cleanDB() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  await mongoose.connection.db.dropCollection('appointments').catch(e => console.log('No appointments to drop'));
  console.log('---APPOINTMENTS_CLEANED---');
  process.exit();
}
cleanDB();
