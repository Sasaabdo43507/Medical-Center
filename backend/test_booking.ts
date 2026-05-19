import mongoose from 'mongoose';
import Appointment from './src/models/Appointment';
import User from './src/models/User';

async function testBooking() {
  try {
    await mongoose.connect('mongodb://localhost:27017/medicare');
    const doctor = await User.findOne({ role: 'Doctor' });
    const patient = await User.findOne({ role: 'Patient' });
    
    if (!doctor || !patient) {
      console.log('Error: Doctor or Patient not found in DB');
      process.exit();
    }

    console.log(`Testing booking for Doctor: ${doctor._id} and Patient: ${patient._id}`);
    
    const newApp = await Appointment.create({
      doctorId: doctor._id,
      patientId: patient._id,
      date: new Date('2026-05-14'),
      timeSlot: '10:00 AM',
      amount: 300,
      status: 'Confirmed',
      paymentStatus: 'Pending'
    });

    console.log('---TEST_BOOKING_SUCCESS---', newApp._id);
  } catch (error: any) {
    console.log('---TEST_BOOKING_FAILED---', error.message);
  }
  process.exit();
}

testBooking();
