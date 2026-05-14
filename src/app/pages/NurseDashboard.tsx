import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { NurseDashboardLayout } from '../components/NurseDashboardLayout';
import { Search } from 'lucide-react';

interface Appointment {
  id: string;
  childName: string;
  parentName: string;
  appointmentTime: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

// Mock recent appointments
const mockRecentAppointments: Appointment[] = [
  {
    id: '1',
    childName: 'Emma Johnson',
    parentName: 'Sarah Johnson',
    appointmentTime: '10:00 AM - Aug 15, 2026',
    status: 'Confirmed',
  },
  {
    id: '2',
    childName: 'Liam Johnson',
    parentName: 'Sarah Johnson',
    appointmentTime: '2:00 PM - Aug 20, 2026',
    status: 'Confirmed',
  },
  {
    id: '3',
    childName: 'Emma Johnson',
    parentName: 'Sarah Johnson',
    appointmentTime: '9:00 AM - Jul 10, 2026',
    status: 'Completed',
  },
  {
    id: '4',
    childName: 'Liam Johnson',
    parentName: 'Sarah Johnson',
    appointmentTime: '11:00 AM - Jun 25, 2026',
    status: 'Completed',
  },
];

export default function NurseDashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleViewAppointment = (appointmentId: string) => {
    navigate(`/nurse/appointments/${appointmentId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-[#8CC63F]/10 text-[#8CC63F] border-[#8CC63F]/20';
      case 'Completed':
        return 'bg-[#2F9CC5]/10 text-[#2F9CC5] border-[#2F9CC5]/20';
      case 'Cancelled':
        return 'bg-[#F05A28]/10 text-[#F05A28] border-[#F05A28]/20';
      default:
        return 'bg-[#58595B]/10 text-[#58595B] border-[#58595B]/20';
    }
  };

  return (
    <NurseDashboardLayout title="Dashboard">
      {/* Search Section */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <div className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#58595B]/40"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by child name, parent name, or date"
            className="w-full pl-12 pr-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && searchQuery.trim()) {
                navigate('/nurse/appointments', { state: { searchQuery } });
              }
            }}
          />
        </div>
      </div>

      {/* Recent Appointments Section */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
        <h2 className="text-[#58595B] mb-6">Recent Appointments</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(88,89,91,0.2)]">
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">Child Name</th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">Parent Name</th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">Appointment Time</th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">Status</th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockRecentAppointments.map((appointment) => (
                <tr
                  key={appointment.id}
                  className="border-b border-[rgba(88,89,91,0.1)] last:border-0"
                >
                  <td className="py-4 pr-4 text-[#58595B]">{appointment.childName}</td>
                  <td className="py-4 pr-4 text-[#58595B]">{appointment.parentName}</td>
                  <td className="py-4 pr-4 text-[#58595B]">{appointment.appointmentTime}</td>
                  <td className="py-4 pr-4">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs border ${getStatusColor(
                        appointment.status
                      )}`}
                    >
                      {appointment.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <button
                      onClick={() => handleViewAppointment(appointment.id)}
                      className="px-4 py-2 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors text-sm"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </NurseDashboardLayout>
  );
}
