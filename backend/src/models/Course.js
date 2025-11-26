import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    level: { type: String, enum: ['Undergraduate', 'Postgraduate'], required: true },
    durationYears: { type: Number, required: true },
    description: { type: String, required: true },
    highlights: [{ type: String }]
  },
  { timestamps: true }
);

const Course = mongoose.model('Course', courseSchema);
export default Course;
