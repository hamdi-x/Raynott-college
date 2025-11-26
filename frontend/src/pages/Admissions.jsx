import React from 'react';
import PageHeader from '../components/PageHeader.jsx';
import SectionCard from '../components/SectionCard.jsx';

const steps = [
  {
    title: 'Submit online application',
    detail:
      'Fill in your basic details, academic history, and preferred program. Upload scanned copies of your marksheets.'
  },
  {
    title: 'Aptitude & subject test',
    detail:
      'Shortlisted candidates will be invited for an online test based on logical reasoning and basic subject knowledge.'
  },
  {
    title: 'Personal interview',
    detail:
      'Our faculty panel will interact with you to understand your interests, goals and assess communication skills.'
  },
  {
    title: 'Offer & confirmation',
    detail:
      'Selected candidates will receive a provisional offer. Pay the confirmation fee within the given timeline to block your seat.'
  }
];

export default function Admissions() {
  return (
    <>
      <PageHeader
        eyebrow="Admissions"
        title="Join Raynott College"
        description="We look for curious, motivated learners ready to work hard and grow. Admissions are open for the 2025–26 academic year."
      />

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-[2fr,1.3fr]">
          <div>
            <h2 className="text-base font-semibold text-slate-50">How admissions work</h2>
            <p className="mt-1 text-xs text-slate-300">
              Our selection process balances your academic record with your aptitude, motivation,
              and potential. We welcome applicants from all backgrounds.
            </p>

            <ol className="mt-5 space-y-3 text-xs">
              {steps.map((step, index) => (
                <li key={step.title} className="glass-card border-slate-700/70 p-4">
                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-50">{step.title}</h3>
                      <p className="mt-1 text-xs text-slate-300">{step.detail}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-2xl border border-amber-600/40 bg-amber-500/5 p-4 text-xs text-amber-100">
              <p className="font-semibold">Important dates (Tentative)</p>
              <ul className="mt-2 space-y-1">
                <li>• Applications open: 10 March 2025</li>
                <li>• Round 1 deadline: 30 April 2025</li>
                <li>• Round 2 deadline: 15 June 2025</li>
                <li>• Orientation week: Last week of July 2025</li>
              </ul>
            </div>
          </div>

          <aside className="space-y-3">
            <SectionCard icon="🧮" title="Eligibility – Undergraduate (B.Sc / BBA)">
              <ul className="mt-1 space-y-1">
                <li>• Completed 10+2 from a recognised board.</li>
                <li>• Minimum 60% aggregate (5% relaxation for reserved categories).</li>
                <li>• Mathematics required for Computer Science programs.</li>
              </ul>
            </SectionCard>
            <SectionCard icon="📊" title="Eligibility – Postgraduate (M.Sc / MDS)">
              <ul className="mt-1 space-y-1">
                <li>• Undergraduate degree in relevant discipline.</li>
                <li>• Minimum 55% aggregate or equivalent CGPA.</li>
                <li>• Prior project or internship experience preferred.</li>
              </ul>
            </SectionCard>
            <SectionCard icon="💳" title="Scholarships & financial aid">
              <ul className="mt-1 space-y-1">
                <li>• Merit-based scholarships up to 75% tuition fee waiver.</li>
                <li>• Need-based support for eligible students.</li>
                <li>• Tie-ups with leading banks for education loans.</li>
              </ul>
            </SectionCard>
          </aside>
        </div>
      </section>
    </>
  );
}
