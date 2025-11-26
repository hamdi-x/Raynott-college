import express from 'express';
import Inquiry from '../models/Inquiry.js';

const router = express.Router();

// POST /api/inquiries
router.post('/', async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const inquiry = await Inquiry.create({ name, email, phone, subject, message });
    res.status(201).json({ message: 'Inquiry submitted successfully', inquiry });
  } catch (err) {
    next(err);
  }
});

export default router;
