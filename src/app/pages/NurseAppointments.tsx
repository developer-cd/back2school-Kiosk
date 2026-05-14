import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { NurseDashboardLayout } from '../components/NurseDashboardLayout';
import { Search, Calendar } from 'lucide-react';

interface Appointment {
  id: string;
  childName: string;
  parentName: string;
  appointmentType: string;
  dateTime: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

// Mock appointments data
const mockAppointments: Appointment[] = [
  {
    id: '1',
    childName: 'Emma Johnson',
    parentName: 'Sarah Johnson',
    appointmentType: 'Physical Examination',
    dateTime: 'Aug 15, 2026 - 10:00 AM',
    status: 'Confirmed',
  },
  {
    id: '2',
    childName: 'Liam Johnson',
    parentName: 'Sarah Johnson',
    appointmentType: 'Vision Screening',
    dateTime: 'Aug 20, 2026 - 2:00 PM',
    status: 'Confirmed',
  },
  {
    id: '3',
    childName: 'Emma Johnson',
    parentName: 'Sarah Johnson',
    appointmentType: 'Dental Screening',
    dateTime: 'Jul 10, 2026 - 9:00 AM',
    status: 'Completed',
  },
  {
    id: '4',
    childName: 'Liam Johnson',
    parentName: 'Sarah Johnson',
    appointmentType: 'Hearing Screening',
    dateTime: 'Jun 25, 2026 - 11:00 AM',
    status: 'Completed',
  },
  {
    id: '5',
    childName: 'Michael Smith',
    parentName: 'John Smith',
    appointmentType: 'Physical Examination',
    dateTime: 'Aug 18, 2026 - 1:00 PM',
    status: 'Confirmed',
  },
  {
    id: '6',
    childName: 'Sophia Williams',
    parentName: 'Emily Williams',
    appointmentType: 'Vision Screening',
    dateTime: 'Aug 22, 2026 - 3:00 PM',
    status: 'Confirmed',
  },
];

export default function NurseAppointments() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState(location.state?.searchQuery || '');
  const [dateFilter, setDateFilter] = useState('');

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

  // Filter appointments
  const filteredAppointments = mockAppointments.filter((apt) => {
    const matchesSearch =
      apt.childName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.parentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDate = dateFilter ? apt.dateTime.includes(dateFilter) : true;
    return matchesSearch && matchesDate;
  });

  return (
    <NurseDashboardLayout title="Appointments">
      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search Input */}
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#58595B]/40"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by child name, parent name"
              className="w-full pl-12 pr-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
            />
          </div>

          {/* Date Filter */}
          <div className="relative">
            <Calendar
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#58595B]/40"
            />
            <input
              type="text"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              placeholder="Filter by date (e.g., Aug 15, 2026)"
              className="w-full pl-12 pr-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[#58595B]">All Appointments</h2>
          <p className="text-sm text-[#58595B]/70">
            Showing {filteredAppointments.length} of {mockAppointments.length} appointments
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(88,89,91,0.2)]">
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">Child Name</th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">Parent Name</th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">
                  Appointment Type
                </th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">Date & Time</th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3 pr-4">Status</th>
                <th className="text-left text-sm text-[#58595B]/70 pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((appointment) => (
                  <tr
                    key={appointment.id}
                    className="border-b border-[rgba(88,89,91,0.1)] last:border-0"
                  >
                    <td className="py-4 pr-4 text-[#58595B]">{appointment.childName}</td>
                    <td className="py-4 pr-4 text-[#58595B]">{appointment.parentName}</td>
                    <td className="py-4 pr-4 text-[#58595B]">{appointment.appointmentType}</td>
                    <td className="py-4 pr-4 text-[#58595B]">{appointment.dateTime}</td>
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
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#58595B]/70">
                    No appointments found matching your search criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </NurseDashboardLayout>
  );
}
