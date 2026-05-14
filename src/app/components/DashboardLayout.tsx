import React from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Sidebar />
      <Navbar title={title} userRole="admin" />
      <main className="ml-64 pt-20">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}