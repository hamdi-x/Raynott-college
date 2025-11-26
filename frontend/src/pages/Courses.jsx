import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PageHeader from '../components/PageHeader.jsx';
import SectionCard from '../components/SectionCard.jsx';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
});

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const res = await api.get('/courses');
        setCourses(res.data || []);
      } catch (err) {
        setError('Unable to fetch courses. Please ensure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Programs & Courses"
        description="Choose from industry-aligned undergraduate and postgraduate programs designed to prepare you for tomorrow's careers."
      />

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-4 md:grid-cols-[2fr,1fr]">
          <div className="space-y-3">
            {loading && (
              <p className="text-sm text-slate-300">Loading courses from the server...</p>
            )}
            {error && (
              <p className="text-xs text-red-400 glass-card border border-red-900/60 px-4 py-3">
                {error}
              </p>
            )}
            {!loading && !error && courses.length === 0 && (
              <p className="text-sm text-slate-300">
                No courses available yet. Please check again later.
              </p>
            )}

            {!loading &&
              courses.map((course) => (
                <div
                  key={course._id}
                  className="glass-card border-slate-700/70 p-4 hover:border-primary/60 hover:shadow-primary/30"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-primary-light">
                        {course.department}
                      </p>
                      <h2 className="text-base font-semibold text-slate-50">
                        {course.name}{' '}
                        <span className="text-xs font-normal text-slate-400">
                          ({course.code})
                        </span>
                      </h2>
                      <p className="mt-1 text-xs text-slate-300">{course.description}</p>
                    </div>
                    <div className="text-right text-xs text-slate-300">
                      <p className="font-semibold text-slate-100">{course.level}</p>
                      <p>Duration: {course.durationYears} years</p>
                    </div>
                  </div>
                  {course.highlights && course.highlights.length > 0 && (
                    <ul className="mt-3 grid gap-1 text-[11px] text-slate-300 sm:grid-cols-3">
                      {course.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
          </div>

          <aside className="space-y-3">
            <SectionCard icon="📚" title="Credit system">
              All programs follow the Choice Based Credit System (CBCS) with continuous internal
              evaluation and end-semester exams.
            </SectionCard>
            <SectionCard icon="⏰" title="Class schedule">
              Classes run from 9:00 AM to 4:30 PM with dedicated lab hours and project studio
              time each week.
            </SectionCard>
            <SectionCard icon="🏅" title="Honours & minors">
              High-performing students can opt for an Honours track or pursue interdisciplinary
              minors in design, finance, or psychology.
            </SectionCard>
          </aside>
        </div>
      </section>
    </>
  );
}
