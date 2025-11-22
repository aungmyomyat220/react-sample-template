import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('authToken');
    navigate('/login', { replace: true });
  };

  const baseClasses =
    'block rounded px-3 py-2 text-sm font-medium transition hover:bg-gray-200 hover:text-gray-900';

  type NavItem = {
    to: string;
    label: string;
    end?: boolean;
  };

  const navItems: NavItem[] = [
    { to: '/', label: 'Dashboard', end: true },
    { to: '/teams', label: 'Teams' },
    { to: '/users', label: 'Users' },
    { to: '/settings', label: 'Settings' },
  ];

  return (
    <aside className="flex min-h-screen w-60 flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-4 py-5">
        <h2 className="text-lg font-semibold text-gray-900">My App</h2>
        <p className="text-sm text-gray-500">Quick navigation</p>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `${baseClasses} ${isActive ? 'bg-gray-900 text-white hover:bg-gray-900 hover:text-white' : 'text-gray-600'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-gray-200 px-4 py-4">
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full rounded bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
