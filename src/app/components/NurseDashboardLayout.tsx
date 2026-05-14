import React from 'react';
import { NurseSidebar } from './NurseSidebar';
import { Navbar } from './Navbar';

interface NurseDashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

export function NurseDashboardLayout({ children, title }: NurseDashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-[#F5F5F5] overflow-hidden">
      <NurseSidebar />
      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <Navbar title={title} userRole="nurse" />
        <main className="flex-1 overflow-y-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pt-20">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
