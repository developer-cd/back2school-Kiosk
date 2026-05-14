import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { LayoutDashboard, Search, MapPin, Calendar, Users, FileText, UserCog } from 'lucide-react';
import { useAppDispatch } from '../store/hooks';
import { logoutThunk } from '../store/authThunks';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard' },
  { id: 'appointments', label: 'Appointments', icon: <Search size={20} />, path: '/admin/find-registration' },
  { id: 'locations', label: 'Locations', icon: <MapPin size={20} />, path: '/admin/locations' },
  { id: 'events', label: 'Events', icon: <Calendar size={20} />, path: '/admin/events' },
  { id: 'staff', label: 'Staff Management', icon: <Users size={20} />, path: '/admin/staff' },
  { id: 'parents', label: 'Parent Management', icon: <UserCog size={20} />, path: '/admin/parents' },
  { id: 'reports', label: 'Reports', icon: <FileText size={20} />, path: '/admin/reports' },
];

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();

  return (
    <aside className="w-64 bg-white border-r border-[rgba(88,89,91,0.2)] h-screen flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="h-20 px-6 border-b border-[rgba(88,89,91,0.2)] flex items-center">
        <img src={logoImage} alt="Project LINK Logo" className="h-10 w-auto" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-[#1F6FA9] text-white'
                  : 'text-[#58595B] hover:bg-[#F5F5F5]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-[rgba(88,89,91,0.2)]">
        <button
          onClick={async () => {
            await dispatch(logoutThunk());
            navigate('/');
          }}
          className="w-full text-left px-4 py-3 text-[#58595B] hover:bg-[#F5F5F5] rounded-lg transition-all"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}