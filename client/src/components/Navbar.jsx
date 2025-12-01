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
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-lg font-semibold text-brand">
          CampusCollab
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/explore" className={navLinkClasses}>
            Explore
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={navLinkClasses}>
              Dashboard
            </NavLink>
          )}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden text-sm text-slate-600 sm:block">
                {user.name} • {user.university || 'Student'}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:border-brand"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:border-brand"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-brand px-4 py-1 text-sm font-medium text-white hover:bg-brand-dark"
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

