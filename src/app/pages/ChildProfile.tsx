import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '../components/Button';
import { ArrowLeft, Edit2, User, Calendar, BookOpen, School } from 'lucide-react';

// Mock data
const mockChild = {
  id: '1',
  firstName: 'Emma',
  lastName: 'Johnson',
  dateOfBirth: '2015-08-15',
  gender: 'Female',
  grade: '3rd Grade',
  school: 'Lincoln Elementary School',
  medicalNotes: 'Allergic to penicillin',
};

const mockAppointments = [
  {
    id: '1',
    service: 'Physical Examination',
    date: '2026-08-15',
    time: '10:00 AM',
    location: 'Lincoln Elementary School',
    status: 'Confirmed',
  },
  {
    id: '2',
    service: 'Vision Screening',
    date: '2026-07-20',
    time: '2:00 PM',
    location: 'Lincoln Elementary School',
    status: 'Completed',
  },
];

export default function ChildProfile() {
  const navigate = useNavigate();
  const { id } = useParams();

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
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <button
          onClick={() => navigate('/parent/my-children')}
          className="flex items-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
        >
          <ArrowLeft size={20} />
          Back to My Children
        </button>

        {/* Child Information Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <User size={40} className="text-[#2F9CC5]" />
              </div>
              <div>
                <h2 className="text-[#58595B] mb-2">
                  {mockChild.firstName} {mockChild.lastName}
                </h2>
                <p className="text-[#58595B]/70">
                  {calculateAge(mockChild.dateOfBirth)} years old • {mockChild.gender}
                </p>
              </div>
            </div>
            <Button
              onClick={() => navigate(`/parent/my-children/${id}/edit`)}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Edit2 size={16} />
              Edit
            </Button>
          </div>

          {/* Child Details Grid */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <Calendar size={20} className="text-[#2F9CC5] mt-1" />
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">Date of Birth</p>
                  <p className="text-[#58595B]">
                    {new Date(mockChild.dateOfBirth).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <BookOpen size={20} className="text-[#2F9CC5] mt-1" />
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">Grade</p>
                  <p className="text-[#58595B]">{mockChild.grade}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <School size={20} className="text-[#2F9CC5] mt-1" />
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">School</p>
                  <p className="text-[#58595B]">{mockChild.school}</p>
                </div>
              </div>

              {mockChild.medicalNotes && (
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-[#F05A28] rounded-full" />
                  </div>
                  <div>
                    <p className="text-sm text-[#58595B]/70 mb-1">Medical Notes</p>
                    <p className="text-[#58595B]">{mockChild.medicalNotes}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Appointments History */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Appointment History</h3>
            <Button
              onClick={() => navigate('/parent/schedule')}
              className="flex items-center gap-2"
            >
              <Calendar size={16} />
              Schedule Appointment
            </Button>
          </div>

          <div className="space-y-4">
            {mockAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-[#58595B]">{appointment.service}</h4>
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          appointment.status === 'Confirmed'
                            ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                            : appointment.status === 'Completed'
                            ? 'bg-[#2F9CC5]/10 text-[#2F9CC5]'
                            : 'bg-[#58595B]/10 text-[#58595B]'
                        }`}
                      >
                        {appointment.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#58595B]/70 mb-1">
                      {formatDate(appointment.date)} at {appointment.time}
                    </p>
                    <p className="text-sm text-[#58595B]/70">
                      Location: {appointment.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
