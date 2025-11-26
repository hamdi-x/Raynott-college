import React, { useState } from 'react';
import axios from 'axios';
import PageHeader from '../components/PageHeader.jsx';
import SectionCard from '../components/SectionCard.jsx';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
});

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      await api.post('/inquiries', form);
      setStatus({
        type: 'success',
        message: 'Thanks for reaching out. Our admissions office will respond soon.'
      });
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          'Something went wrong while submitting your query. Please ensure the backend is running and try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We are here to help"
        description="Got questions about programs, scholarships, or campus life? Reach out to the Raynott College admissions team."
      />

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-[1.5fr,1.2fr]">
          <form
            onSubmit={handleSubmit}
            className="glass-card border-slate-700/70 p-5 text-sm text-slate-100"
          >
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="block text-xs text-slate-300">
                  Full name<span className="text-red-500"> *</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full rounded-xl border border-slate-700/70 bg-slate-950/40 px-3 py-2 text-xs text-slate-100 outline-none focus:border-primary"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300">
                  Email address<span className="text-red-500"> *</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full rounded-xl border border-slate-700/70 bg-slate-950/40 px-3 py-2 text-xs text-slate-100 outline-none focus:border-primary"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300">Phone (optional)</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-700/70 bg-slate-950/40 px-3 py-2 text-xs text-slate-100 outline-none focus:border-primary"
                  placeholder="+91-"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300">
                  Subject<span className="text-red-500"> *</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full rounded-xl border border-slate-700/70 bg-slate-950/40 px-3 py-2 text-xs text-slate-100 outline-none focus:border-primary"
                  placeholder="Admissions, scholarship, visit…"
                />
              </div>
            </div>
            <div className="mt-3">
              <label className="block text-xs text-slate-300">
                Your message<span className="text-red-500"> *</span>
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                className="mt-1 w-full rounded-xl border border-slate-700/70 bg-slate-950/40 px-3 py-2 text-xs text-slate-100 outline-none focus:border-primary"
                placeholder="Share a few lines about your query…"
              />
            </div>

            {status.message && (
              <p
                className={`mt-3 rounded-xl border px-3 py-2 text-xs ${
                  status.type === 'success'
                    ? 'border-emerald-600/60 bg-emerald-500/10 text-emerald-100'
                    : 'border-red-700/60 bg-red-500/10 text-red-100'
                }`}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary mt-4 disabled:opacity-60"
            >
              {submitting ? 'Sending…' : 'Submit Query'}
            </button>
          </form>

          <aside className="space-y-3 text-xs text-slate-300">
            <SectionCard icon="📍" title="Campus address">
              Raynott College, Raynott Knowledge Park,
              <br />
              Outer Ring Road, Bengaluru – 560 103, India.
            </SectionCard>
            <SectionCard icon="☎️" title="Contact details">
              <p>Admissions helpline: +91-98765-43210</p>
              <p>Email: admissions@raynottcollege.edu</p>
              <p>General queries: info@raynottcollege.edu</p>
            </SectionCard>
            <SectionCard icon="🕒" title="Office hours">
              Monday to Friday: 9:30 AM – 5:30 PM
              <br />
              Saturdays: 9:30 AM – 1:30 PM
            </SectionCard>
          </aside>
        </div>
      </section>
    </>
  );
}
