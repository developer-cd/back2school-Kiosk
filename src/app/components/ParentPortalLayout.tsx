import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { Home, Users, Calendar, ClipboardList, LogOut, User } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppDispatch } from '../store/hooks';
import { logoutThunk } from '../store/authThunks';

const navItems = [
  { label: 'Dashboard', path: '/parent/dashboard', icon: Home },
  { label: 'My Children', path: '/parent/my-children', icon: Users },
  { label: 'Schedule Appointment', path: '/parent/schedule', icon: Calendar },
  { label: 'My Appointments', path: '/parent/appointments', icon: ClipboardList },
];

export function ParentPortalLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    navigate('/parent/login');
  };

  // Get page title based on current route
  const getPageTitle = () => {
    const currentItem = navItems.find(item => item.path === location.pathname);
    return currentItem ? currentItem.label : 'Dashboard';
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-[rgba(88,89,91,0.2)] flex flex-col">
        {/* Logo */}
        <div className="h-20 px-6 border-b border-[rgba(88,89,91,0.2)] flex items-center">
          <img src={logoImage} alt="Project LINK Logo" className="h-10 w-auto" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left ${
                  isActive
                    ? 'bg-[#2F9CC5] text-white'
                    : 'text-[#58595B] hover:bg-[#F5F5F5]'
                }`}
              >
                <Icon size={20} className="flex-shrink-0" />
                <span className="whitespace-nowrap overflow-hidden text-ellipsis">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-[rgba(88,89,91,0.2)]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#F05A28] hover:bg-[#F05A28]/10 transition-all"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <div className="h-20 bg-white border-b border-[rgba(88,89,91,0.2)] px-8 flex items-center justify-between">
          <h1 className="text-[#58595B]">{getPageTitle()}</h1>
          <button
            onClick={() => navigate('/parent/profile')}
            className="flex items-center gap-3 hover:bg-[#F5F5F5] rounded-lg p-2 transition-all"
          >
            <div className="w-10 h-10 bg-[#2F9CC5] rounded-full flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm text-[#58595B]">Parent Account</p>
              <p className="text-xs text-[#58595B]/70">parent@example.com</p>
            </div>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}