import React from 'react';

export default function PageHeader({ title, eyebrow, description }) {
  return (
    <section className="border-b border-slate-800/70 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {eyebrow && (
          <p className="mb-2 inline-flex rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-light">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-sm text-slate-300">{description}</p>
        )}
      </div>
    </section>
  );
}
