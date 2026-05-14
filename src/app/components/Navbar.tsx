import React from 'react';
import { Bell, User } from 'lucide-react';
import { useNavigate } from 'react-router';

interface NavbarProps {
  title: string;
  userRole?: 'admin' | 'staff' | 'nurse';
  userName?: string;
  userTitle?: string;
}

export function Navbar({ title, userRole = 'admin', userName, userTitle }: NavbarProps) {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    const profilePaths = {
      admin: '/admin/profile',
      staff: '/staff/profile',
      nurse: '/nurse/profile',
    };
    navigate(profilePaths[userRole]);
  };

  const getProfileColor = () => {
    const colors = {
      admin: '#1F6FA9',
      staff: '#8CC63F',
      nurse: '#F05A28',
    };
    return colors[userRole];
  };

  const getDefaultName = () => {
    const names = {
      admin: 'Admin User',
      staff: 'Staff Member',
      nurse: 'Nurse Staff',
    };
    return names[userRole];
  };

  const getDefaultTitle = () => {
    const titles = {
      admin: 'Administrator',
      staff: 'Staff',
      nurse: 'Nurse',
    };
    return titles[userRole];
  };

  return (
    <header className="h-20 bg-white border-b border-[rgba(88,89,91,0.2)] flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-10">
      {/* Page Title */}
      <h1 className="text-[#58595B]">{title}</h1>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Notification Icon */}
        <button className="relative p-2 text-[#58595B] hover:bg-[#F5F5F5] rounded-lg transition-all">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#F05A28] rounded-full"></span>
        </button>

        {/* Profile */}
        <button
          onClick={handleProfileClick}
          className="flex items-center gap-3 hover:bg-[#F5F5F5] rounded-lg p-2 transition-all"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: getProfileColor() }}
          >
            <User size={20} className="text-white" />
          </div>
          <div className="text-left">
            <p className="text-sm text-[#58595B]">{userName || getDefaultName()}</p>
            <p className="text-xs text-[#58595B]/70">{userTitle || getDefaultTitle()}</p>
          </div>
        </button>
      </div>
    </header>
  );
}