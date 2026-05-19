import mongoose from 'mongoose';
import DoctorSchedule from './src/models/DoctorSchedule';

async function fixSchedule() {
  await mongoose.connect('mongodb://localhost:27017/medicare');
  const doctorId = '6a0f31be4c0f54336858a0f9'; // Example ID, better search by email
  const doctor = await (require('./src/models/User').default).findOne({ email: 'asassasa7878@gmail.com' });
  
  if (doctor) {
    console.log('Found doctor, fixing schedule...');
    await DoctorSchedule.findOneAndUpdate(
      { doctorId: doctor._id },
      {
        doctorId: doctor._id,
        workingDays: [
          { day: 'Saturday', startTime: '09:00', endTime: '17:00', isAvailable: true },
          { day: 'Sunday', startTime: '09:00', endTime: '17:00', isAvailable: true },
          { day: 'Monday', startTime: '09:00', endTime: '17:00', isAvailable: true },
          { day: 'Tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
          { day: 'Wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
          { day: 'Thursday', startTime: '09:00', endTime: '17:00', isAvailable: true },
          { day: 'Friday', startTime: '09:00', endTime: '17:00', isAvailable: false }
        ]
      },
      { upsert: true }
    );
    console.log('---SCHEDULE_FIXED---');
  } else {
    console.log('Doctor not found');
  }
  process.exit();
}

fixSchedule();
