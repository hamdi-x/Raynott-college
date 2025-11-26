import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/campus-life', label: 'Campus Life' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    [
      'px-3 py-2 rounded-full text-sm font-medium transition',
      isActive
        ? 'bg-primary text-white shadow-lg shadow-primary/40'
        : 'text-slate-200 hover:bg-slate-800/80'
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-white text-lg font-bold shadow-lg shadow-primary/50">
            R
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-100">Raynott College</p>
            <p className="text-xs text-slate-400">Where ideas turn into impact</p>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClasses} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </div>
          <a href="#apply" className="btn-primary text-xs">
            Apply Now
          </a>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-xl border border-slate-700/80 p-2 text-slate-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1">
            <span className="block h-0.5 w-5 bg-current"></span>
            <span className="block h-0.5 w-5 bg-current"></span>
            <span className="block h-0.5 w-5 bg-current"></span>
          </div>
        </button>

        {open && (
          <div className="absolute left-0 top-full w-full border-b border-slate-800/80 bg-slate-950/95 md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={linkClasses}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href="#apply"
                className="btn-primary mt-2 justify-center"
                onClick={() => setOpen(false)}
              >
                Apply Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
