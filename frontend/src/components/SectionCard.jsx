import React from 'react';

export default function SectionCard({ icon, title, children }) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-start gap-3">
        <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-50">{title}</h3>
          <div className="mt-1.5 text-xs text-slate-300">{children}</div>
        </div>
      </div>
    </div>
  );
}
