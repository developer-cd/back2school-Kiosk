import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartDataPoint {
  name: string;
  registrations: number;
}

interface RegistrationChartProps {
  data: ChartDataPoint[];
}

export function RegistrationChart({ data }: RegistrationChartProps) {
  const gradientId = React.useId();
  
  return (
    <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[#58595B]">Registration Trends</h3>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#2F9CC5]"></div>
          <span className="text-sm text-[#58595B]/70">Registrations</span>
        </div>
      </div>
      
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2F9CC5" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#2F9CC5" stopOpacity={0.01}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="rgba(88,89,91,0.1)" 
              vertical={false}
            />
            <XAxis 
              dataKey="name" 
              stroke="#58595B"
              style={{ fontSize: '12px', fill: 'rgba(88,89,91,0.7)' }}
              axisLine={{ stroke: 'rgba(88,89,91,0.2)' }}
              tickLine={false}
            />
            <YAxis 
              stroke="#58595B"
              style={{ fontSize: '12px', fill: 'rgba(88,89,91,0.7)' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#58595B',
                border: 'none',
                borderRadius: '8px',
                color: '#FFFFFF',
                fontSize: '12px',
                padding: '8px 12px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }}
              labelStyle={{ color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}
              itemStyle={{ color: '#FFFFFF', fontWeight: 500 }}
              cursor={{ stroke: '#2F9CC5', strokeWidth: 2, strokeDasharray: '5 5' }}
            />
            <Area 
              type="monotone" 
              dataKey="registrations" 
              stroke="#2F9CC5" 
              strokeWidth={3}
              fillOpacity={1} 
              fill={`url(#${gradientId})`}
              activeDot={{ r: 6, fill: '#2F9CC5', stroke: '#FFFFFF', strokeWidth: 2 }}
              isAnimationActive={true}
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}