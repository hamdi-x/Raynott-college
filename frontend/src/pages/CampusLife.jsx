import React from 'react';
import PageHeader from '../components/PageHeader.jsx';
import SectionCard from '../components/SectionCard.jsx';

const clubs = [
  {
    name: 'CodeSpace',
    focus: 'Competitive programming, open source contributions, hackathons.'
  },
  {
    name: 'Pixel & Pen',
    focus: 'Design, photography, filmmaking, and creative writing.'
  },
  {
    name: 'E-Cell Raynott',
    focus: 'Entrepreneurship, startup events, and pitch competitions.'
  },
  {
    name: 'Raynott Sports League',
    focus: 'Cricket, football, badminton, table tennis, and athletics.'
  }
];

export default function CampusLife() {
  return (
    <>
      <PageHeader
        eyebrow="Campus Life"
        title="Live, learn, and build together"
        description="Campus life at Raynott is energetic, collaborative, and inclusive. Learn in classrooms, but grow in clubs, labs, and corridors."
      />

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-[1.5fr,1.2fr]">
          <div className="space-y-4">
            <SectionCard icon="🏫" title="Smart classrooms & labs">
              Interactive classrooms, fully-equipped computer labs, and dedicated maker-space for
              electronics, robotics, and hardware tinkering.
            </SectionCard>
            <SectionCard icon="📚" title="Library & learning commons">
              Quiet reading zones, discussion pods, e-resources, and access to leading journals
              and MOOCs.
            </SectionCard>
            <SectionCard icon="🏡" title="On-campus housing">
              Separate hostels for all genders, 24x7 security, common rooms, and healthy
              multi-cuisine mess facilities.
            </SectionCard>
            <SectionCard icon="🎉" title="Fests & flagship events">
              Annual tech fest, cultural fest, and sports league – plus internal hackathons and
              design jams every semester.
            </SectionCard>
          </div>

          <aside className="space-y-3">
            <div className="glass-card border-slate-700/70 p-4">
              <h2 className="text-sm font-semibold text-slate-50">Student clubs</h2>
              <p className="mt-1 text-xs text-slate-300">
                Join or start a club that reflects your interests. Clubs meet every week and
                organise events through the semester.
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-200">
                {clubs.map((club) => (
                  <li
                    key={club.name}
                    className="rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2"
                  >
                    <p className="font-semibold">{club.name}</p>
                    <p className="text-[11px] text-slate-300">{club.focus}</p>
                  </li>
                ))}
              </ul>
            </div>

            <SectionCard icon="🚌" title="Transport & connectivity">
              Fleet of college buses from key parts of the city, ample parking, and metro
              connectivity within 15 minutes.
            </SectionCard>
            <SectionCard icon="🧑‍⚕️" title="Health & wellbeing">
              On-campus medical room, counselling support, and wellbeing programs across the
              year.
            </SectionCard>
          </aside>
        </div>
      </section>
    </>
  );
}
