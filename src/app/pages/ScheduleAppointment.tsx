import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Calendar, Clock, User, MapPin } from 'lucide-react';

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  grade: string;
}

// Mock children data
const mockChildren: Child[] = [
  {
    id: '1',
    firstName: 'Emma',
    lastName: 'Johnson',
    age: 10,
    grade: '3rd Grade',
  },
  {
    id: '2',
    firstName: 'Liam',
    lastName: 'Johnson',
    age: 7,
    grade: 'Kindergarten',
  },
];

const availableClinics = [
  {
    location: 'North Tampa – Pizzo K-8 School',
    date: '2026-07-11',
    displayDate: '11 July 2026'
  },
  {
    location: 'Plant City – Swindle Medical Center',
    date: '2026-07-18',
    displayDate: '18 July 2026'
  },
  {
    location: 'Ruskin – Lennard High School',
    date: '2026-07-25',
    displayDate: '25 July 2026'
  },
  {
    location: 'North Tampa – Pizzo K-8 School',
    date: '2026-08-01',
    displayDate: '1 August 2026'
  },
  {
    location: 'Plant City – Swindle Medical Center',
    date: '2026-08-08',
    displayDate: '8 August 2026'
  },
  {
    location: 'Ruskin – Lennard High School',
    date: '2026-08-15',
    displayDate: '15 August 2026'
  },
];

const timeSlots = [
  { time: '9:00 AM', available: true },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: true },
  { time: '12:00 PM', available: true },
];

export default function ScheduleAppointment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [scheduleAllChildren, setScheduleAllChildren] = useState(false);
  const [formData, setFormData] = useState({
    childId: '',
    location: '',
    date: '',
    time: '',
  });

  const handleChildSelect = (childId: string) => {
    setScheduleAllChildren(false);
    setFormData((prev) => ({ ...prev, childId }));
  };

  const handleScheduleAll = () => {
    setScheduleAllChildren(true);
    setFormData((prev) => ({ ...prev, childId: 'all' }));
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleClinicSelect = (location: string, date: string) => {
    setFormData((prev) => ({ ...prev, location, date }));
  };

  const handleNext = () => {
    if (step === 1 && formData.childId) {
      setStep(2);
    } else if (step === 2 && formData.date && formData.location) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    // Navigate to payment confirmation (payment already done during registration)
    navigate('/parent/appointments');
  };

  const selectedChild = mockChildren.find((c) => c.id === formData.childId);
  const selectedClinic = availableClinics.find((c) => c.location === formData.location && c.date === formData.date);

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-[#58595B] mb-2">Schedule Appointment</h2>
          <p className="text-[#58595B]/70">Book a clinic appointment for your child</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-4">
          {[1, 2, 3].map((num) => (
            <React.Fragment key={num}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  step >= num
                    ? 'bg-[#2F9CC5] text-white'
                    : 'bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)]'
                }`}
              >
                {num}
              </div>
              {num < 3 && (
                <div
                  className={`w-24 h-0.5 transition-all ${
                    step > num ? 'bg-[#2F9CC5]' : 'bg-[rgba(88,89,91,0.2)]'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Child Selection */}
        {step === 1 && (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
            <h3 className="text-[#58595B] mb-6">Step 1: Select Child</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-[#58595B] mb-4 flex items-center gap-2">
                  <User size={18} />
                  Choose which child needs an appointment <span className="text-[#F05A28]">*</span>
                </label>
                
                {/* Child Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockChildren.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => handleChildSelect(child.id)}
                      className={`p-6 rounded-lg border-2 transition-all text-left ${
                        formData.childId === child.id && !scheduleAllChildren
                          ? 'border-[#2F9CC5] bg-[#2F9CC5]/5'
                          : 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <User size={24} className="text-[#2F9CC5]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[#58595B] font-medium mb-1">
                            {child.firstName} {child.lastName}
                          </p>
                          <p className="text-sm text-[#58595B]/70">
                            {child.age} years • {child.grade}
                          </p>
                        </div>
                        {formData.childId === child.id && !scheduleAllChildren && (
                          <div className="w-6 h-6 bg-[#2F9CC5] rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm">✓</span>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Schedule All Children Button */}
                <div className="mt-6 pt-6 border-t border-[rgba(88,89,91,0.2)]">
                  <button
                    onClick={handleScheduleAll}
                    className={`w-full p-6 rounded-lg border-2 transition-all text-center ${
                      scheduleAllChildren
                        ? 'border-[#2F9CC5] bg-[#2F9CC5]/5'
                        : 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-3">
                      <User size={24} className="text-[#2F9CC5]" />
                      <p className="text-[#58595B] font-medium">Schedule All Registered Children</p>
                      {scheduleAllChildren && (
                        <div className="w-6 h-6 bg-[#2F9CC5] rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">✓</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-[#58595B]/70 mt-2">
                      Book the same appointment for all {mockChildren.length} children
                    </p>
                  </button>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  onClick={() => navigate('/parent/dashboard')}
                  variant="outline"
                  className="flex-1 py-3"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!formData.childId}
                  className="flex-1 py-3"
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Location & Date Selection */}
        {step === 2 && (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
            <h3 className="text-[#58595B] mb-2">Select Location & Date</h3>
            <p className="text-[#2F9CC5] mb-6">Clinics are available only on listed Saturdays.</p>

            {/* Selection Summary */}
            <div className="bg-[#F5F5F5] rounded-lg p-4 mb-6">
              <div className="text-sm">
                <p className="text-[#58595B]/70 mb-1">Selected Child{scheduleAllChildren ? 'ren' : ''}</p>
                <p className="text-[#58595B]">
                  {scheduleAllChildren
                    ? `All ${mockChildren.length} registered children`
                    : `${selectedChild?.firstName} ${selectedChild?.lastName}`
                  }
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                {availableClinics.map((clinic) => (
                  <div
                    key={clinic.location + clinic.date}
                    className={`border-2 rounded-lg p-6 transition-all cursor-pointer ${
                      formData.location === clinic.location && formData.date === clinic.date
                        ? 'border-[#2F9CC5] bg-[#2F9CC5]/5'
                        : 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50'
                    }`}
                    onClick={() => handleClinicSelect(clinic.location, clinic.date)}
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <MapPin size={20} className="text-[#2F9CC5] mt-1 flex-shrink-0" />
                      <h4 className="text-[#58595B] flex-1">{clinic.location}</h4>
                      {formData.location === clinic.location && formData.date === clinic.date && (
                        <div className="w-6 h-6 bg-[#2F9CC5] rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm">✓</span>
                        </div>
                      )}
                    </div>
                    <div className="pl-8">
                      <div className="flex items-center gap-2 bg-white border border-[rgba(88,89,91,0.2)] rounded-lg px-4 py-3">
                        <Calendar size={18} className="text-[#58595B]" />
                        <span className="text-[#58595B]">{clinic.displayDate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <Button onClick={handleBack} variant="outline" className="flex-1 py-3">
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!formData.date || !formData.location}
                  className="flex-1 py-3"
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Time Selection */}
        {step === 3 && (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
            <h3 className="text-[#58595B] mb-6">Step 3: Select Time</h3>

            {/* Selection Summary */}
            <div className="bg-[#F5F5F5] rounded-lg p-4 mb-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-[#58595B]/70 mb-1">Child{scheduleAllChildren ? 'ren' : ''}</p>
                  <p className="text-[#58595B]">
                    {scheduleAllChildren
                      ? `All ${mockChildren.length} registered children`
                      : `${selectedChild?.firstName} ${selectedChild?.lastName}`
                    }
                  </p>
                </div>
                <div>
                  <p className="text-[#58595B]/70 mb-1">Location & Date</p>
                  <p className="text-[#58595B]">{selectedClinic?.location}</p>
                  <p className="text-sm text-[#58595B]/70">{selectedClinic?.displayDate}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[#58595B] mb-3 flex items-center gap-2">
                  <Clock size={18} />
                  Available Time Slots (9 AM - 12 PM)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => slot.available && handleChange('time', slot.time)}
                      disabled={!slot.available}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.time === slot.time
                          ? 'border-[#2F9CC5] bg-[#2F9CC5]/5 text-[#58595B]'
                          : slot.available
                          ? 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50 text-[#58595B]'
                          : 'border-[rgba(88,89,91,0.1)] bg-[#F5F5F5] text-[#58595B]/30 cursor-not-allowed'
                      }`}
                    >
                      <p className="text-center">{slot.time}</p>
                      {!slot.available && (
                        <p className="text-xs text-center mt-1">Unavailable</p>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button onClick={handleBack} variant="outline" className="flex-1 py-3">
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!formData.time}
                  className="flex-1 py-3"
                >
                  Confirm Appointment
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
