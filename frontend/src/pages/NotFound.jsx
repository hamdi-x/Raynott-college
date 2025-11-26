import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-6xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary-light">
        404 – Page not found
      </p>
      <h1 className="mt-3 text-2xl font-semibold text-slate-50">This corridor is closed</h1>
      <p className="mt-2 max-w-md text-xs text-slate-300">
        The page you are looking for does not exist or may have been moved. Use the navigation
        above or return to the homepage.
      </p>
      <Link to="/" className="btn-primary mt-5">
        Back to Home
      </Link>
    </section>
  );
}
