import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';

import coursesRouter from './src/routes/courses.js';
import inquiriesRouter from './src/routes/inquiries.js';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/raynott_college';

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Basic health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Raynott College API running' });
});

// Routes
app.use('/api/courses', coursesRouter);
app.use('/api/inquiries', inquiriesRouter);

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error'
  });
});

// Connect DB and start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
