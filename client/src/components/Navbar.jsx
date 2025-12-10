import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const navLinkClasses = ({ isActive }) =>
  `text-sm font-medium transition ${
    isActive ? 'text-brand' : 'text-slate-500 hover:text-brand'
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row">
        <Link to="/" className="text-lg font-semibold text-brand">
          CampusCollab
        </Link>
        <nav className="flex items-center gap-3 sm:gap-4">
          <NavLink to="/explore" className={navLinkClasses}>
            Explore
          </NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={navLinkClasses}>
                Dashboard
              </NavLink>
              <NavLink to="/profile" className={navLinkClasses}>
                Profile
              </NavLink>
            </>
          )}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <span className="hidden text-xs text-slate-600 sm:block sm:text-sm">
                {user.name} • {user.university || 'Student'}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Logout"
                className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 hover:border-brand sm:text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 hover:border-brand sm:text-sm"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-brand px-3 py-1 text-xs font-medium text-white hover:bg-brand-dark sm:px-4 sm:text-sm"
              >
                Join
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

