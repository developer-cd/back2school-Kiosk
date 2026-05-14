import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { DashboardLayout } from '../components/DashboardLayout';
import { ArrowLeft, Calendar, MapPin, Clock } from 'lucide-react';
import { Button } from '../components/Button';

export default function AdminAppointmentDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const appointment = location.state?.appointment;

  if (!appointment) {
    return (
      <DashboardLayout title="Appointment Details">
        <div className="text-center py-16">
          <p className="text-[#58595B]/70">Appointment not found</p>
          <button
            onClick={() => navigate('/admin/find-registration')}
            className="mt-4 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
          >
            Back to Appointments
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const formatDate = (dateStr: string) => {
    // Format date like "Friday, August 15, 2026"
    return dateStr;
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
    <DashboardLayout title="Appointment Details">
      <div className="space-y-6">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => navigate('/admin/find-registration')}
          className="flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to Appointments
        </Button>

        {/* Header Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <div className="flex items-start justify-between gap-6 mb-6">
            <div className="flex-1">
              <div className="mb-4">
                <p className="text-sm text-[#58595B]/70 mb-1">PATIENT DETAILS</p>
                <h2 className="text-[#58595B] mb-2">asdf fghj</h2>
                <p className="text-[#58595B]/70">Service: School Physical Only</p>
              </div>

              {/* Date/Time/Location Quick Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[#2F9CC5]" />
                  <p className="text-[#58595B]">18 July 2026</p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-[#2F9CC5]" />
                  <p className="text-[#58595B]">11AM</p>
                  <span className="text-sm text-[#58595B]/70">Please arrive 15 mins early</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={18} className="text-[#2F9CC5] mt-0.5" />
                  <div>
                    <p className="text-[#58595B]">Ruskin – Lennard High School</p>
                    <p className="text-sm text-[#58595B]/70">2342 Shell Point Rd E, Ruskin 33570</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Appointment ID Card */}
            <div className="flex flex-col items-center gap-4">
              <div className="bg-[#F5F5F5] border-2 border-[#2F9CC5] rounded-lg p-6 text-center min-w-[200px]">
                <p className="text-xs text-[#58595B]/70 mb-2">APPOINTMENT ID</p>
                <p className="text-2xl text-[#58595B] font-mono tracking-wider">B2S-614360</p>
                <p className="text-xs text-[#58595B]/70 mt-3">Show this ID at check-in</p>
              </div>
              <span
                className={`px-4 py-2 rounded-lg text-sm border ${getStatusColor('Confirmed')}`}
              >
                Confirmed
              </span>
            </div>
          </div>

          {/* Special Instructions */}
          <div className="bg-[#F5F5F5] rounded-lg p-6">
            <h3 className="text-[#58595B] mb-3">Special Instructions</h3>
            <ul className="space-y-2 text-[#58595B]/90">
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>Bring a valid photo ID for the parent/guardian.</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>Bring any previous immunization records if available.</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>Children must be accompanied by a parent or legal guardian.</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>Please arrive 15 minutes prior to your scheduled time.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}