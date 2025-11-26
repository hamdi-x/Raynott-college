import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-100">Raynott College</p>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Raynott Education Trust. All rights reserved.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <Link to="/admissions" className="hover:text-slate-200">
            Admissions
          </Link>
          <Link to="/courses" className="hover:text-slate-200">
            Academic Programs
          </Link>
          <a href="mailto:info@raynottcollege.edu" className="hover:text-slate-200">
            info@raynottcollege.edu
          </a>
          <p className="text-slate-500">+91-98765-43210</p>
        </div>
      </div>
    </footer>
  );
}
