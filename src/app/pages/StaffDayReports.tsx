import React from 'react';
import { StaffDashboardLayout } from '../components/StaffDashboardLayout';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';

interface RosterEntry {
  id: string;
  time: string;
  patient: string;
  serviceRequired: string;
  status: 'Checked In' | 'No Show' | 'Pending';
}

const mockRoster: RosterEntry[] = [
  {
    id: 'R-001',
    time: '9:00 AM',
    patient: 'Emma Williams',
    serviceRequired: 'Physical Exam',
    status: 'Checked In',
  },
  {
    id: 'R-002',
    time: '9:30 AM',
    patient: 'Noah Johnson',
    serviceRequired: 'Dental Screening',
    status: 'Checked In',
  },
  {
    id: 'R-003',
    time: '10:00 AM',
    patient: 'Olivia Brown',
    serviceRequired: 'Vision Screening',
    status: 'No Show',
  },
  {
    id: 'R-004',
    time: '10:30 AM',
    patient: 'Liam Davis',
    serviceRequired: 'Full Service',
    status: 'Checked In',
  },
  {
    id: 'R-005',
    time: '11:00 AM',
    patient: 'Sophia Garcia',
    serviceRequired: 'Physical Exam',
    status: 'Pending',
  },
  {
    id: 'R-006',
    time: '11:30 AM',
    patient: 'Mason Taylor',
    serviceRequired: 'Dental Screening',
    status: 'Pending',
  },
  {
    id: 'R-007',
    time: '1:00 PM',
    patient: 'Ava Martinez',
    serviceRequired: 'Vision Screening',
    status: 'Pending',
  },
  {
    id: 'R-008',
    time: '1:30 PM',
    patient: 'Ethan Wilson',
    serviceRequired: 'Physical Exam',
    status: 'Pending',
  },
];

export default function StaffDayReports() {
  const totalExpected = mockRoster.length;
  const checkedIn = mockRoster.filter((r) => r.status === 'Checked In').length;
  const noShows = mockRoster.filter((r) => r.status === 'No Show').length;
  const remaining = mockRoster.filter((r) => r.status === 'Pending').length;

  const getStatusColor = (status: RosterEntry['status']) => {
    switch (status) {
      case 'Checked In':
        return 'bg-[#8CC63F]/10 text-[#8CC63F]';
      case 'No Show':
        return 'bg-[#F05A28]/10 text-[#F05A28]';
      case 'Pending':
        return 'bg-[#2F9CC5]/10 text-[#2F9CC5]';
      default:
        return 'bg-[#F5F5F5] text-[#58595B]';
    }
  };

  return (
    <StaffDashboardLayout title="Day-Of Operations Report">
      {/* Subtitle */}
      <div className="mb-6">
        <p className="text-sm text-[#58595B]/70">Real-time view of today's clinic attendance.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {/* Total Expected */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#1F6FA9]/10 rounded-lg flex items-center justify-center">
              <Users size={20} className="text-[#1F6FA9]" />
            </div>
            <p className="text-2xl text-[#58595B]">{totalExpected}</p>
          </div>
          <p className="text-sm text-[#58595B]/70">Total Expected</p>
        </div>

        {/* Checked In */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#8CC63F]/10 rounded-lg flex items-center justify-center">
              <UserCheck size={20} className="text-[#8CC63F]" />
            </div>
            <p className="text-2xl text-[#58595B]">{checkedIn}</p>
          </div>
          <p className="text-sm text-[#58595B]/70">Checked In</p>
        </div>

        {/* No Shows */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#F05A28]/10 rounded-lg flex items-center justify-center">
              <UserX size={20} className="text-[#F05A28]" />
            </div>
            <p className="text-2xl text-[#58595B]">{noShows}</p>
          </div>
          <p className="text-sm text-[#58595B]/70">No Shows</p>
        </div>

        {/* Remaining */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#2F9CC5]/10 rounded-lg flex items-center justify-center">
              <Clock size={20} className="text-[#2F9CC5]" />
            </div>
            <p className="text-2xl text-[#58595B]">{remaining}</p>
          </div>
          <p className="text-sm text-[#58595B]/70">Remaining</p>
        </div>
      </div>

      {/* Today's Roster */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[rgba(88,89,91,0.2)]">
          <h3 className="text-[#58595B]">Today's Roster</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F5F5]">
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Time</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Patient</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Service Required</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockRoster.map((entry, index) => (
                <tr
                  key={entry.id}
                  className={`${
                    index !== mockRoster.length - 1 ? 'border-b border-[rgba(88,89,91,0.1)]' : ''
                  } hover:bg-[#F5F5F5]/50 transition-colors`}
                >
                  <td className="px-6 py-4 text-[#58595B]">{entry.time}</td>
                  <td className="px-6 py-4 text-[#58595B]">{entry.patient}</td>
                  <td className="px-6 py-4 text-[#58595B]">{entry.serviceRequired}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm ${getStatusColor(
                        entry.status
                      )}`}
                    >
                      {entry.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </StaffDashboardLayout>
  );
}
