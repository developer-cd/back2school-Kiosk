import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { DashboardLayout } from '../components/DashboardLayout';
import { ArrowLeft } from 'lucide-react';

export default function RegistrationDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const registration = location.state?.registration;

  if (!registration) {
    return (
      <DashboardLayout title="Registration Details">
        <div className="text-center py-16">
          <p className="text-[#58595B]/70">Registration not found</p>
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="mt-4 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Complete':
      case 'Checked In':
        return 'bg-[#8CC63F]/10 text-[#8CC63F]';
      case 'Incomplete':
      case 'Pending':
        return 'bg-[#F05A28]/10 text-[#F05A28]';
      default:
        return 'bg-[#2F9CC5]/10 text-[#2F9CC5]';
    }
  };

  return (
    <DashboardLayout title="Registration Details">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/dashboard')}
          className="flex items-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Child Information */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <h3 className="text-[#58595B] mb-6 pb-3 border-b border-[rgba(88,89,91,0.1)]">
            Child Information
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Child Name</p>
              <p className="text-[#58595B]">{registration.childName}</p>
            </div>
            {registration.childAge && (
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Age</p>
                <p className="text-[#58595B]">{registration.childAge} years</p>
              </div>
            )}
            {registration.childGrade && (
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Grade</p>
                <p className="text-[#58595B]">{registration.childGrade}</p>
              </div>
            )}
          </div>
        </div>

        {/* Parent Information */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <h3 className="text-[#58595B] mb-6 pb-3 border-b border-[rgba(88,89,91,0.1)]">
            Parent Information
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Parent Name</p>
              <p className="text-[#58595B]">{registration.parentName}</p>
            </div>
            {registration.parentEmail && (
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Email</p>
                <p className="text-[#58595B]">{registration.parentEmail}</p>
              </div>
            )}
            {registration.parentPhone && (
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Phone</p>
                <p className="text-[#58595B]">{registration.parentPhone}</p>
              </div>
            )}
          </div>
        </div>

        {/* Appointment/Event Information */}
        {registration.event && (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
            <h3 className="text-[#58595B] mb-6 pb-3 border-b border-[rgba(88,89,91,0.1)]">
              Appointment / Event
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Event Name</p>
                <p className="text-[#58595B]">{registration.event}</p>
              </div>
              {registration.date && (
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">Date & Time</p>
                  <p className="text-[#58595B]">{registration.date}</p>
                </div>
              )}
              {registration.location && (
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">Location</p>
                  <p className="text-[#58595B]">{registration.location}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Status Information */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <h3 className="text-[#58595B] mb-6 pb-3 border-b border-[rgba(88,89,91,0.1)]">
            Status
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[#58595B]/70 mb-2">Current Status</p>
              <span
                className={`inline-flex px-4 py-2 rounded-full text-sm ${getStatusColor(
                  registration.status
                )}`}
              >
                {registration.status}
              </span>
            </div>
            {registration.lastUpdated && (
              <div>
                <p className="text-sm text-[#58595B]/70 mb-1">Last Updated</p>
                <p className="text-[#58595B]">{registration.lastUpdated}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
