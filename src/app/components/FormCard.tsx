import React from 'react';

interface FormCardProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function FormCard({ children, title, subtitle }: FormCardProps) {
  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_32px_rgba(88,89,91,0.12)] p-8">
      <div className="mb-8">
        <h1 className="mb-2 text-[#58595B]">{title}</h1>
        {subtitle && <p className="text-[#58595B]/70">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
