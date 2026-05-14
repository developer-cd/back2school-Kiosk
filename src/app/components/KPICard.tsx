import React from 'react';

interface KPICardProps {
  title: string;
  value: string | number;
  color?: string;
}

export function KPICard({ title, value, color = '#1F6FA9' }: KPICardProps) {
  return (
    <div className="bg-white rounded-xl border border-[rgba(88,89,91,0.2)] p-6 hover:shadow-[0_4px_16px_rgba(88,89,91,0.08)] transition-all">
      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-[#58595B]/70">{title}</p>
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: color }}
          ></div>
        </div>
        <p className="text-4xl font-semibold text-[#58595B]" style={{ color }}>{value}</p>
      </div>
    </div>
  );
}