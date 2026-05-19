import express from 'express';
import { getMySchedule, updateSchedule } from '../controllers/scheduleController';
import { protect, authorize } from '../middlewares/authMiddleware';
import DoctorSchedule from '../models/DoctorSchedule';

const router = express.Router();

router.get('/my-schedule', protect, authorize('Doctor'), getMySchedule);
router.put('/update', protect, authorize('Doctor'), updateSchedule);

// Public route for patients
router.get('/:doctorId', async (req, res) => {
  try {
    let schedule = await DoctorSchedule.findOne({ doctorId: req.params.doctorId });
    if (!schedule) {
      schedule = {
        doctorId: req.params.doctorId,
        slotDuration: 30,
        workingDays: [
          { day: 'Saturday', isAvailable: true, startTime: '09:00', endTime: '17:00' },
          { day: 'Sunday', isAvailable: true, startTime: '09:00', endTime: '17:00' },
          { day: 'Monday', isAvailable: true, startTime: '09:00', endTime: '17:00' },
          { day: 'Tuesday', isAvailable: true, startTime: '09:00', endTime: '17:00' },
          { day: 'Wednesday', isAvailable: true, startTime: '09:00', endTime: '17:00' },
          { day: 'Thursday', isAvailable: true, startTime: '09:00', endTime: '17:00' },
          { day: 'Friday', isAvailable: true, startTime: '09:00', endTime: '17:00' }
        ]
      } as any;
    }
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching doctor schedule' });
  }
});

export default router;

