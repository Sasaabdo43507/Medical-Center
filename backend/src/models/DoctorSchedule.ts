import mongoose from 'mongoose';

const doctorScheduleSchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  workingDays: [{
    day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
    startTime: { type: String, default: '09:00' },
    endTime: { type: String, default: '17:00' },
    isAvailable: { type: Boolean, default: true }
  }],
  offDays: [{ type: Date }], // Specific dates the doctor is away
  slotDuration: { type: Number, default: 30 }, // minutes per patient
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('DoctorSchedule', doctorScheduleSchema);
