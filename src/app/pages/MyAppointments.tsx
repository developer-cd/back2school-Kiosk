import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Calendar, MapPin, Clock, User, Eye } from 'lucide-react';

interface Appointment {
  id: string;
  childId: string;
  childName: string;
  service: string;
  date: string;
  time: string;
  location: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

// Mock data
const mockAppointments: Appointment[] = [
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
  {
    id: '2',
    childId: '2',
    childName: 'Liam Johnson',
    service: 'Vision Screening',
    date: '2026-08-20',
    time: '2:00 PM',
    location: 'Lincoln Elementary School',
    status: 'Confirmed',
  },
  {
    id: '3',
    childId: '1',
    childName: 'Emma Johnson',
    service: 'Dental Screening',
    date: '2026-07-10',
    time: '9:00 AM',
    location: 'Washington Middle School',
    status: 'Completed',
  },
  {
    id: '4',
    childId: '2',
    childName: 'Liam Johnson',
    service: 'Hearing Screening',
    date: '2026-06-25',
    time: '11:00 AM',
    location: 'Lincoln Elementary School',
    status: 'Completed',
  },
];

export default function MyAppointments() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  const today = new Date();

  const upcomingAppointments = mockAppointments.filter((apt) => {
    const aptDate = new Date(apt.date);
    return aptDate >= today && apt.status !== 'Completed' && apt.status !== 'Cancelled';
  });

  const pastAppointments = mockAppointments.filter((apt) => {
    const aptDate = new Date(apt.date);
    return aptDate < today || apt.status === 'Completed' || apt.status === 'Cancelled';
  });

  const filteredAppointments =
    filter === 'upcoming'
      ? upcomingAppointments
      : filter === 'past'
      ? pastAppointments
      : mockAppointments;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-[#8CC63F]/10 text-[#8CC63F]';
      case 'Completed':
        return 'bg-[#2F9CC5]/10 text-[#2F9CC5]';
      case 'Cancelled':
        return 'bg-[#F05A28]/10 text-[#F05A28]';
      default:
        return 'bg-[#58595B]/10 text-[#58595B]';
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[#58595B] mb-2">My Appointments</h2>
            <p className="text-[#58595B]/70">View and manage your scheduled appointments</p>
          </div>
          <Button
            onClick={() => navigate('/parent/schedule')}
            className="flex items-center gap-2"
          >
            <Calendar size={18} />
            Schedule Appointment
          </Button>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-2 inline-flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg transition-all ${
              filter === 'all'
                ? 'bg-[#2F9CC5] text-white'
                : 'text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            All ({mockAppointments.length})
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-6 py-2 rounded-lg transition-all ${
              filter === 'upcoming'
                ? 'bg-[#2F9CC5] text-white'
                : 'text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            Upcoming ({upcomingAppointments.length})
          </button>
          <button
            onClick={() => setFilter('past')}
            className={`px-6 py-2 rounded-lg transition-all ${
              filter === 'past'
                ? 'bg-[#2F9CC5] text-white'
                : 'text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            Past ({pastAppointments.length})
          </button>
        </div>

        {/* Appointments List */}
        {filteredAppointments.length > 0 ? (
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 hover:border-[#2F9CC5]/50 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-[#58595B]">{appointment.service}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-start gap-2">
                        <User size={16} className="text-[#2F9CC5] mt-0.5" />
                        <div>
                          <p className="text-xs text-[#58595B]/70 mb-0.5">Child</p>
                          <p className="text-sm text-[#58595B]">{appointment.childName}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Calendar size={16} className="text-[#2F9CC5] mt-0.5" />
                        <div>
                          <p className="text-xs text-[#58595B]/70 mb-0.5">Date</p>
                          <p className="text-sm text-[#58595B]">
                            {new Date(appointment.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Clock size={16} className="text-[#2F9CC5] mt-0.5" />
                        <div>
                          <p className="text-xs text-[#58595B]/70 mb-0.5">Time</p>
                          <p className="text-sm text-[#58595B]">{appointment.time}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <MapPin size={16} className="text-[#2F9CC5] mt-0.5" />
                        <div>
                          <p className="text-xs text-[#58595B]/70 mb-0.5">Location</p>
                          <p className="text-sm text-[#58595B]">{appointment.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <Button 
                    variant="outline" 
                    className="ml-4 flex items-center gap-2"
                    onClick={() => navigate(`/parent/appointments/${appointment.id}`)}
                  >
                    <Eye size={16} />
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-12">
            <div className="text-center">
              <Calendar size={64} className="text-[#58595B]/30 mx-auto mb-4" />
              <h3 className="text-[#58595B] mb-2">No Appointments Found</h3>
              <p className="text-[#58595B]/70 mb-6">
                {filter === 'upcoming'
                  ? 'You have no upcoming appointments'
                  : filter === 'past'
                  ? 'You have no past appointments'
                  : 'You have not scheduled any appointments yet'}
              </p>
              <Button onClick={() => navigate('/parent/schedule')}>
                Schedule Your First Appointment
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}