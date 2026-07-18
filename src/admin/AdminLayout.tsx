import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, User, Zap, Briefcase, Award,
  GraduationCap, BookOpen, Phone, Navigation, Layers,
  LogOut, ExternalLink,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/admin/dashboard',       label: 'Dashboard',      icon: LayoutDashboard },
  { to: '/admin/layout',          label: 'Layout & Order', icon: Layers },
  { to: '/admin/hero',            label: 'Hero',           icon: User },
  { to: '/admin/skills',          label: 'Skills',         icon: Zap },
  { to: '/admin/experience',      label: 'Experience',     icon: Briefcase },
  { to: '/admin/certifications',  label: 'Certifications', icon: Award },
  { to: '/admin/education',       label: 'Education',      icon: GraduationCap },
  { to: '/admin/articles',        label: 'Articles',       icon: BookOpen },
  { to: '/admin/contact',         label: 'Contact',        icon: Phone },
  { to: '/admin/navigation',      label: 'Navigation',     icon: Navigation },
];

interface Props {
  onLogout: () => void;
}

export default function AdminLayout({ onLogout }: Props) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem('admin_token');
    onLogout();
    navigate('/admin');
  }

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-gray-900 border-r border-gray-800 flex flex-col">
        {/* Brand */}
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">AM</span>
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Admin Panel</div>
              <div className="text-xs text-gray-500">Portfolio CMS</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors mx-2 rounded-lg mb-0.5 ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-400 font-medium'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                }`
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="p-3 border-t border-gray-800 space-y-1">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-400
                       hover:text-gray-200 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Portfolio
          </a>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-400
                       hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
