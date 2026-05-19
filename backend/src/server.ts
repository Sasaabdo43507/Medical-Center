import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes';
import appointmentRoutes from './routes/appointmentRoutes';
import clinicRoutes from './routes/clinicRoutes';
import serviceRoutes from './routes/serviceRoutes';
import medicalRoutes from './routes/medicalRoutes';
import scheduleRoutes from './routes/scheduleRoutes';
import receptionRoutes from './routes/receptionRoutes';
import aiRoutes from './routes/aiRoutes';
import fileRoutes from './routes/fileRoutes';
import passwordRoutes from './routes/passwordRoutes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/clinic', clinicRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/medical', medicalRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/reception', receptionRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/password', passwordRoutes);

const PORT = process.env.PORT || 5000;
app.get('/health', (req, res) => res.send('API is running...'));

if (require.main === module) {
  mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medicare')
    .then(() => {
      console.log('MongoDB Connected');
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error(err));
}

export default app;
