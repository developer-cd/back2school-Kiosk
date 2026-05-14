import React from 'react';
import { StaffSidebar } from './StaffSidebar';
import { Navbar } from './Navbar';

interface StaffDashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

export function StaffDashboardLayout({ children, title }: StaffDashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-[#F5F5F5] overflow-hidden">
      <StaffSidebar />
      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <Navbar title={title} userRole="staff" />
        <main className="flex-1 overflow-y-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pt-20">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}