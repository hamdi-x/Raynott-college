import React from 'react';
import { Link } from 'react-router-dom';
import SectionCard from '../components/SectionCard.jsx';

const stats = [
  { label: 'Years of Excellence', value: '25+' },
  { label: 'Recruiting Companies', value: '120+' },
  { label: 'Programs Offered', value: '30+' },
  { label: 'Campus Acreage', value: '40+' }
];

export default function Home() {
  return (
    <>
      <section className="border-b border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:flex-row md:items-center">
          <div className="flex-1">
            <p className="inline-flex rounded-full bg-slate-900/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-light">
              Raynott College · Bengaluru
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
              A modern campus for the{' '}
              <span className="bg-gradient-to-r from-primary-light via-primary to-accent bg-clip-text text-transparent">
                next generation
              </span>{' '}
              of leaders.
            </h1>
            <p className="mt-3 text-sm text-slate-300 md:text-base">
              Raynott College blends strong academic foundations with industry-ready skills.
              Learn from practitioners, build real projects, and graduate with a portfolio you can
              be proud of.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link to="/admissions" className="btn-primary">
                Start Your Application
              </Link>
              <Link to="/courses" className="btn-outline">
                Explore Programs
              </Link>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 text-sm text-slate-200 sm:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label} className="glass-card border-slate-700/70 px-4 py-3">
                  <dt className="text-xs text-slate-400">{item.label}</dt>
                  <dd className="text-lg font-semibold">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex-1">
            <div className="glass-card relative overflow-hidden p-4 md:p-6">
              <div className="absolute inset-x-0 -top-32 h-64 bg-gradient-to-b from-primary/40 via-accent/20 to-transparent opacity-70" />
              <div className="relative grid gap-3">
                <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-light">
                    Campus Snapshot
                  </p>
                  <p className="mt-2 text-xs text-slate-200">
                    A tech-first campus with high-speed Wi‑Fi, digital classrooms, innovation
                    labs and dedicated collaboration zones.
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-200">
                    <div className="rounded-xl bg-slate-900/70 p-3">
                      <p className="text-[10px] text-slate-400">Innovation Lab</p>
                      <p className="mt-1 font-semibold">24x7 access</p>
                    </div>
                    <div className="rounded-xl bg-slate-900/70 p-3">
                      <p className="text-[10px] text-slate-400">Library</p>
                      <p className="mt-1 font-semibold">40k+ volumes</p>
                    </div>
                    <div className="rounded-xl bg-slate-900/70 p-3">
                      <p className="text-[10px] text-slate-400">Hostels</p>
                      <p className="mt-1 font-semibold">On-campus</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-2xl border border-green-500/25 bg-gradient-to-br from-green-500/10 via-slate-900/80 to-slate-900/90 p-4">
                    <p className="text-[10px] uppercase tracking-wide text-green-400">
                      Placement Highlights 2024
                    </p>
                    <p className="mt-1 text-2xl font-semibold">₹18.2 LPA</p>
                    <p className="text-[11px] text-slate-300">Average CTC (CS &amp; DS)</p>
                  </div>
                  <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4">
                    <p className="text-[10px] uppercase tracking-wide text-slate-400">
                      Recruiters
                    </p>
                    <ul className="mt-2 space-y-1 text-[11px] text-slate-200">
                      <li>• Razorpay, Swiggy, Zoho</li>
                      <li>• Deloitte, KPMG, EY</li>
                      <li>• Infosys, TCS, Accenture</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800/80 bg-slate-950/60">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-50">Three pillars of Raynott</h2>
              <p className="mt-1 text-xs text-slate-300">
                Thoughtfully designed programs that help you grow technically, professionally, and personally.
              </p>
            </div>
            <Link to="/courses" className="text-xs font-medium text-primary-light hover:text-primary">
              View all programs →
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <SectionCard icon="🎓" title="Industry-aligned curriculum">
              Courses co-designed with practitioners in software, data, and business to keep the
              syllabus always current.
            </SectionCard>
            <SectionCard icon="🤝" title="Mentorship & career support">
              1:1 mentorship, resume clinics, mock interviews, and placement training from day one.
            </SectionCard>
            <SectionCard icon="🌱" title="Campus life that energises">
              Clubs, fests, hackathons, and sports leagues that ensure you grow beyond the classroom.
            </SectionCard>
          </div>
        </div>
      </section>

      <section id="apply" className="border-b border-slate-800/80 bg-gradient-to-r from-primary/10 via-slate-950 to-accent/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 md:flex-row">
          <div>
            <h2 className="text-xl font-semibold text-slate-50">Ready to take the next step?</h2>
            <p className="mt-1 max-w-xl text-xs text-slate-200">
              Submit your application in under 15 minutes. Our admissions team will review your
              profile and reach out within 3 working days.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/admissions" className="btn-primary">
              View Admissions Process
            </Link>
            <Link to="/contact" className="btn-outline">
              Speak to Admissions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
