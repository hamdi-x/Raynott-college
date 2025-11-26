import express from 'express';
import Course from '../models/Course.js';

const router = express.Router();

// Seed some default courses if DB is empty
const defaultCourses = [
  {
    name: 'Bachelor of Computer Science',
    code: 'BCS101',
    department: 'Computer Science',
    level: 'Undergraduate',
    durationYears: 3,
    description: 'Foundational program in algorithms, data structures, and software engineering.',
    highlights: [
      'Hands-on labs and projects',
      'Internship opportunities with tech companies',
      'Cloud and DevOps fundamentals'
    ]
  },
  {
    name: 'Bachelor of Business Administration',
    code: 'BBA102',
    department: 'Management Studies',
    level: 'Undergraduate',
    durationYears: 3,
    description: 'Program focused on core business concepts, marketing, and finance.',
    highlights: [
      'Live case studies',
      'Industry mentorship',
      'Entrepreneurship cell support'
    ]
  },
  {
    name: 'Master of Data Science',
    code: 'MDS501',
    department: 'Computer Science',
    level: 'Postgraduate',
    durationYears: 2,
    description: 'Advanced program in machine learning, AI, and big data technologies.',
    highlights: [
      'Capstone industry project',
      'Research-oriented curriculum',
      'High-performance computing lab access'
    ]
  }
];

async function ensureSeeded() {
  const count = await Course.countDocuments();
  if (count === 0) {
    await Course.insertMany(defaultCourses);
    console.log('Seeded default courses');
  }
}

// GET /api/courses
router.get('/', async (req, res, next) => {
  try {
    await ensureSeeded();
    const courses = await Course.find().sort({ level: 1, name: 1 });
    res.json(courses);
  } catch (err) {
    next(err);
  }
});

// GET /api/courses/:id
router.get('/:id', async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    next(err);
  }
});

export default router;
