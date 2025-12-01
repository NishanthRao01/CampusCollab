import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
    <p className="text-sm uppercase tracking-wide text-slate-400">404</p>
    <h1 className="mt-2 text-3xl font-bold text-slate-900">Page not found</h1>
    <p className="mt-2 text-sm text-slate-500">
      We couldn&apos;t find what you were looking for. Return to the dashboard or explore projects.
    </p>
    <div className="mt-4 flex gap-3">
      <Link to="/dashboard" className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">
        Dashboard
      </Link>
      <Link to="/explore" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
        Explore
      </Link>
    </div>
  </div>
);

export default NotFound;

