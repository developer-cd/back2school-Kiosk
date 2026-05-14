import React from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { Button } from './Button';

interface CancelAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  appointmentId: string;
}

export function CancelAppointmentModal({
  isOpen,
  onClose,
  onConfirm,
  appointmentId,
}: CancelAppointmentModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-lg max-w-lg w-full mx-4 p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#58595B] hover:text-[#58595B]/70 transition-colors"
        >
          <X size={24} />
        </button>

        {/* Title */}
        <h2 className="text-[#58595B] mb-6">Cancel Appointment</h2>

        {/* Cancellation Policy Banner */}
        <div className="bg-[#FEF3E8] border-2 border-[#F05A28]/20 rounded-lg p-6 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle size={24} className="text-[#F05A28] flex-shrink-0" />
            <div>
              <h3 className="text-[#F05A28] mb-2">Cancellation Policy</h3>
              <p className="text-[#58595B]/90">
                Registration fees are non-refundable. If you cancel and create a new appointment within 48 hours of the clinic date, a new $10 fee will be required.
              </p>
            </div>
          </div>
        </div>

        {/* Confirmation Message */}
        <p className="text-[#58595B] mb-6">
          Are you sure you want to cancel the appointment for <strong>sdfgh</strong> on{' '}
          <strong>11 July 2026</strong>?
        </p>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            onClick={onClose}
            variant="outline"
            className="flex-1 py-3"
          >
            Keep Appointment
          </Button>
          <Button
            onClick={onConfirm}
            className="flex-1 py-3 bg-[#F05A28] hover:bg-[#F05A28]/90 text-white"
          >
            Yes, Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}