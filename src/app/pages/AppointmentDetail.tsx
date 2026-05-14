import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '../components/Button';
import { CancelAppointmentModal } from '../components/CancelAppointmentModal';
import { Calendar, MapPin, Clock, User, Phone, Mail, ArrowLeft, FileText, CreditCard } from 'lucide-react';

interface Appointment {
  id: string;
  childId: string;
  childName: string;
  service: string;
  date: string;
  time: string;
  location: string;
  locationAddress: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  confirmationNumber: string;
  appointmentId: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  notes?: string;
  paymentStatus?: 'Paid' | 'Pending';
  paymentAmount?: string;
  paymentMethod?: string;
  paymentDate?: string;
}

// Mock data - same as MyAppointments but with additional details
const mockAppointments: Appointment[] = [
  {
    id: '1',
    childId: '1',
    childName: 'Emma Johnson',
    service: 'Physical Examination',
    date: '2026-08-15',
    time: '10:00 AM',
    location: 'Lincoln Elementary School',
    locationAddress: '123 School St, Tampa, FL 33601',
    status: 'Confirmed',
    confirmationNumber: 'APT-2026-001',
    appointmentId: '123456789',
    parentName: 'Sarah Johnson',
    parentPhone: '(813) 555-0123',
    parentEmail: 'parent@example.com',
    notes: 'Please arrive 15 minutes early for check-in.',
    paymentStatus: 'Paid',
    paymentAmount: '$50.00',
    paymentMethod: 'Credit Card',
    paymentDate: '2026-08-10',
  },
  {
    id: '2',
    childId: '2',
    childName: 'Liam Johnson',
    service: 'Vision Screening',
    date: '2026-08-20',
    time: '2:00 PM',
    location: 'Lincoln Elementary School',
    locationAddress: '123 School St, Tampa, FL 33601',
    status: 'Confirmed',
    confirmationNumber: 'APT-2026-002',
    appointmentId: '987654321',
    parentName: 'Sarah Johnson',
    parentPhone: '(813) 555-0123',
    parentEmail: 'parent@example.com',
    notes: 'Bring child\'s current glasses if applicable.',
    paymentStatus: 'Pending',
    paymentAmount: '$30.00',
    paymentMethod: 'Credit Card',
    paymentDate: '2026-08-15',
  },
  {
    id: '3',
    childId: '1',
    childName: 'Emma Johnson',
    service: 'Dental Screening',
    date: '2026-07-10',
    time: '9:00 AM',
    location: 'Washington Middle School',
    locationAddress: '456 Main Ave, Tampa, FL 33602',
    status: 'Completed',
    confirmationNumber: 'APT-2026-003',
    appointmentId: '135792468',
    parentName: 'Sarah Johnson',
    parentPhone: '(813) 555-0123',
    parentEmail: 'parent@example.com',
  },
  {
    id: '4',
    childId: '2',
    childName: 'Liam Johnson',
    service: 'Hearing Screening',
    date: '2026-06-25',
    time: '11:00 AM',
    location: 'Lincoln Elementary School',
    locationAddress: '123 School St, Tampa, FL 33601',
    status: 'Completed',
    confirmationNumber: 'APT-2026-004',
    appointmentId: '246813579',
    parentName: 'Sarah Johnson',
    parentPhone: '(813) 555-0123',
    parentEmail: 'parent@example.com',
  },
];

export default function AppointmentDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const appointment = mockAppointments.find((apt) => apt.id === id);

  if (!appointment) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-12 text-center">
            <h2 className="text-[#58595B] mb-4">Appointment Not Found</h2>
            <p className="text-[#58595B]/70 mb-6">
              The appointment you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => navigate('/parent/appointments')}>
              Back to My Appointments
            </Button>
          </div>
        </div>
      </div>
    );
  }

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
        return 'bg-[#8CC63F]/10 text-[#8CC63F] border-[#8CC63F]/20';
      case 'Completed':
        return 'bg-[#2F9CC5]/10 text-[#2F9CC5] border-[#2F9CC5]/20';
      case 'Cancelled':
        return 'bg-[#F05A28]/10 text-[#F05A28] border-[#F05A28]/20';
      default:
        return 'bg-[#58595B]/10 text-[#58595B] border-[#58595B]/20';
    }
  };

  const [isCancelModalOpen, setCancelModalOpen] = useState(false);

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => navigate('/parent/appointments')}
          className="flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to My Appointments
        </Button>

        {/* Header Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <div className="flex items-start justify-between gap-6 mb-6">
            <div className="flex-1">
              <div className="mb-4">
                <p className="text-sm text-[#58595B]/70 mb-1">PATIENT DETAILS</p>
                <h2 className="text-[#58595B] mb-2">{appointment.childName}</h2>
                <p className="text-[#58595B]/70">Service: {appointment.service}</p>
              </div>

              {/* Date/Time/Location Quick Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[#2F9CC5]" />
                  <p className="text-[#58595B]">{formatDate(appointment.date)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-[#2F9CC5]" />
                  <p className="text-[#58595B]">{appointment.time}</p>
                  <span className="text-sm text-[#58595B]/70">Please arrive 15 mins early</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={18} className="text-[#2F9CC5] mt-0.5" />
                  <div>
                    <p className="text-[#58595B]">{appointment.location}</p>
                    <p className="text-sm text-[#58595B]/70">{appointment.locationAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Appointment ID Card */}
            <div className="flex flex-col items-center gap-4">
              <div className="bg-[#F5F5F5] border-2 border-[#2F9CC5] rounded-lg p-6 text-center min-w-[200px]">
                <p className="text-xs text-[#58595B]/70 mb-2">APPOINTMENT ID</p>
                <p className="text-2xl text-[#58595B] font-mono tracking-wider">B2S-{appointment.appointmentId}</p>
                <p className="text-xs text-[#58595B]/70 mt-3">Show this ID at check-in</p>
              </div>
              <span
                className={`px-4 py-2 rounded-lg text-sm border ${getStatusColor(appointment.status)}`}
              >
                {appointment.status}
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

          {/* Payment Section */}
          {appointment.paymentStatus && (
            <div className="mt-6 pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <div className="flex items-start gap-3">
                <CreditCard size={20} className="text-[#2F9CC5] mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs text-[#58595B]/70 mb-2">Payment Details</p>
                  <p className="text-[#58595B]">
                    Status: {appointment.paymentStatus} <br />
                    Amount: {appointment.paymentAmount} <br />
                    Method: {appointment.paymentMethod} <br />
                    Date: {appointment.paymentDate}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons - Confirmed */}
        {appointment.status === 'Confirmed' && (
          <div className="bg-[#F5F5F5] rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[#58595B] mb-1">Need to make changes?</h3>
                <p className="text-sm text-[#58595B]/70">
                  Please contact us to reschedule or cancel your appointment.
                </p>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => navigate('/parent/my-children/add')}>Add Child</Button>
                <Button
                  variant="outline"
                  className="text-[#F05A28] border-[#F05A28]/20 hover:bg-[#F05A28]/10"
                  onClick={() => setCancelModalOpen(true)}
                >
                  Cancel Appointment
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons - Completed */}
        {appointment.status === 'Completed' && (
          <div className="bg-[#F5F5F5] rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[#58595B] mb-1">Appointment Completed</h3>
                <p className="text-sm text-[#58595B]/70">
                  Thank you for using our services. You can schedule another appointment or add a new child.
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={() => navigate('/parent/my-children/add')}
                  variant="outline"
                >
                  Add Child
                </Button>
                <Button onClick={() => navigate('/parent/schedule')}>
                  Schedule New Appointment
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Cancel Appointment Modal */}
        <CancelAppointmentModal
          isOpen={isCancelModalOpen}
          onClose={() => setCancelModalOpen(false)}
          appointmentId={appointment.appointmentId}
          onConfirm={() => {
            // Handle cancellation logic here
            setCancelModalOpen(false);
          }}
        />
      </div>
    </div>
  );
}