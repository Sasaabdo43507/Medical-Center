import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';

const generateToken = (userId: string, role: string) => {
  return jwt.sign({ userId, role }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '30d' });
};

export const register = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, phone } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await User.create({ firstName, lastName, email, passwordHash, role: 'Patient', phone });
    const token = generateToken(user.id, user.role);

    res.status(201).json({ user: { id: user.id, firstName: user.firstName, lastName: user.lastName, role: user.role, email: user.email, imageUrl: user.imageUrl, avatar: user.avatar }, token });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createStaff = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, role, phone, specialty, degree, experience, imageUrl } = req.body;
    
    if (!['Doctor', 'Receptionist', 'Admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role for staff creation' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await User.create({ firstName, lastName, email, passwordHash, role, phone, specialty, degree, experience, imageUrl });

    res.status(201).json({ message: `${role} created successfully`, user });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getStaff = async (req: Request, res: Response) => {
  try {
    // Robust search for both capitalized and lowercase roles to ensure no data is missed
    const staff = await User.find({ 
      role: { $in: ['Doctor', 'Receptionist', 'doctor', 'receptionist'] } 
    }).select('-passwordHash');
    res.status(200).json(staff);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getDoctors = async (req: Request, res: Response) => {
  try {
    const doctors = await User.find({ 
      role: { $in: ['Doctor', 'doctor'] } 
    }).select('-passwordHash');
    res.status(200).json(doctors);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateStaff = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (updates.password) {
      const salt = await bcrypt.genSalt(10);
      updates.passwordHash = await bcrypt.hash(updates.password, salt);
      delete updates.password;
    }

    const user = await User.findByIdAndUpdate(id, updates, { new: true }).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'Staff member not found' });

    res.status(200).json({ message: 'Staff updated successfully', user });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteStaff = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ message: 'Staff member not found' });
    res.status(200).json({ message: 'Staff account deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken(user.id, user.role);
    res.status(200).json({ user: { id: user.id, firstName: user.firstName, lastName: user.lastName, role: user.role, email: user.email, imageUrl: user.imageUrl, avatar: user.avatar }, token });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


