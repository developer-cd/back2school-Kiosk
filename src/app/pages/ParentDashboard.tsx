import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Calendar, Plus, User, ClipboardList } from 'lucide-react';

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  grade: string;
}

// Mock data
const mockChildren: Child[] = [
  {
    id: '1',
    firstName: 'Emma',
    lastName: 'Johnson',
    dateOfBirth: '2015-08-15',
    grade: '3rd Grade',
  },
  {
    id: '2',
    firstName: 'Liam',
    lastName: 'Johnson',
    dateOfBirth: '2018-03-22',
    grade: 'Kindergarten',
  },
];

const mockUpcomingAppointments = [
  {
    id: '1',
    childId: '1',
    childName: 'Emma Johnson',
    service: 'Physical Examination',
    date: '2026-08-15',
    time: '10:00 AM',
    location: 'Lincoln Elementary School',
    status: 'Confirmed',
  },
];

export default function ParentDashboard() {
  const navigate = useNavigate();
  const [selectedChildId, setSelectedChildId] = useState(mockChildren[0]?.id || '');
  const selectedChild = mockChildren.find((child) => child.id === selectedChildId);

  const calculateAge = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-[#58595B] mb-2">Welcome, Alias ducimus sed n</h2>
          <p className="text-[#58595B]/70">Manage your family's clinic appointments.</p>
        </div>

        {/* Children Registration Status Banner */}
        <div className="bg-[#FEF3E8] border-2 border-[#F05A28]/20 rounded-lg p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="flex-shrink-0 mt-1">
              <div className="w-8 h-8 bg-[#F05A28] text-white rounded flex items-center justify-center">
                ⚠
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-[#F05A28] mb-2">Action Required: Complete Child Registration</h3>
              <p className="text-[#58595B]/90 mb-1">
                You created an account but haven't registered a child yet. Please add your child to determine their eligibility and schedule an appointment. (An email reminder has been sent).
              </p>
              <p className="text-[#58595B]/70 text-sm">
                Children added: <span className="font-medium">{mockChildren.length} of 32</span>
              </p>
            </div>
          </div>
          <Button
            onClick={() => navigate('/parent/my-children/add')}
            className="bg-[#2F9CC5] hover:bg-[#1F6FA9] text-white"
          >
            Register Child Now
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-6">
          <button
            onClick={() => navigate('/parent/my-children')}
            className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 hover:border-[#2F9CC5] transition-all text-left"
          >
            <User size={32} className="text-[#2F9CC5] mb-3" />
            <h4 className="text-[#58595B] mb-2">Manage Children</h4>
            <p className="text-sm text-[#58595B]/70">
              View and update your children's information
            </p>
          </button>

          <button
            onClick={() => navigate('/parent/schedule')}
            className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 hover:border-[#2F9CC5] transition-all text-left"
          >
            <Calendar size={32} className="text-[#2F9CC5] mb-3" />
            <h4 className="text-[#58595B] mb-2">Schedule Appointment</h4>
            <p className="text-sm text-[#58595B]/70">Book a clinic appointment for your child</p>
          </button>

          <button
            onClick={() => navigate('/parent/appointments')}
            className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 hover:border-[#2F9CC5] transition-all text-left"
          >
            <ClipboardList size={32} className="text-[#2F9CC5] mb-3" />
            <h4 className="text-[#58595B] mb-2">View Appointments</h4>
            <p className="text-sm text-[#58595B]/70">See all scheduled and past appointments</p>
          </button>
        </div>

        {/* Child Switcher */}
        {mockChildren.length > 0 && (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
            <div className="flex items-center justify-between mb-4">
              <label className="text-[#58595B]">Select Child</label>
              <Button
                onClick={() => navigate('/parent/my-children/add')}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Plus size={18} />
                Add Child
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockChildren.map((child) => (
                <button
                  key={child.id}
                  onClick={() => setSelectedChildId(child.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedChildId === child.id
                      ? 'border-[#2F9CC5] bg-[#2F9CC5]/5'
                      : 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <User size={20} className="text-[#2F9CC5]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#58595B] truncate">
                        {child.firstName} {child.lastName}
                      </p>
                      <p className="text-sm text-[#58595B]/70">
                        {calculateAge(child.dateOfBirth)} years • {child.grade}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Selected Child Overview */}
        {selectedChild && (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#58595B]">
                {selectedChild.firstName}'s Overview
              </h3>
              <Button
                onClick={() => navigate(`/parent/my-children/${selectedChild.id}`)}
                variant="outline"
              >
                View Profile
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Age</p>
                <p className="text-[#58595B]">{calculateAge(selectedChild.dateOfBirth)} years</p>
              </div>
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Grade</p>
                <p className="text-[#58595B]">{selectedChild.grade}</p>
              </div>
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Date of Birth</p>
                <p className="text-[#58595B]">
                  {new Date(selectedChild.dateOfBirth).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Upcoming Appointments</h3>
            <Button
              onClick={() => navigate('/parent/schedule')}
              className="flex items-center gap-2"
            >
              <Calendar size={18} />
              Schedule Appointment
            </Button>
          </div>

          {mockUpcomingAppointments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockUpcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg hover:border-[#2F9CC5]/50 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <h4 className="text-[#58595B] flex-1">{appointment.service}</h4>
                      <span className="px-3 py-1 bg-[#8CC63F]/10 text-[#8CC63F] rounded-full text-sm whitespace-nowrap">
                        {appointment.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#58595B]/70">
                      Child: {appointment.childName}
                    </p>
                    <p className="text-sm text-[#58595B]/70">
                      {formatDate(appointment.date)} at {appointment.time}
                    </p>
                    <p className="text-sm text-[#58595B]/70">
                      Location: {appointment.location}
                    </p>
                    <Button
                      onClick={() => navigate('/parent/appointments')}
                      variant="outline"
                      className="w-full text-sm py-2"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar size={48} className="text-[#58595B]/30 mx-auto mb-4" />
              <p className="text-[#58595B]/70 mb-4">No upcoming appointments</p>
              <Button onClick={() => navigate('/parent/schedule')}>
                Schedule Your First Appointment
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}