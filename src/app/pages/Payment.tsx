import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { CreditCard, Mail, Calendar, MapPin, Clock, AlertCircle } from 'lucide-react';

const paymentMethodOptions = [
  { value: 'credit-card', label: 'Credit Card' },
  { value: 'debit-card', label: 'Debit Card' },
  { value: 'insurance', label: 'Insurance' },
];

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [formData, setFormData] = useState({
    paymentMethod: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  // Get appointment data from previous step
  const appointmentData = location.state?.appointmentData || {};

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Mock payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);

      // Redirect to appointments after success
      setTimeout(() => {
        navigate('/parent/appointments');
      }, 3000);
    }, 2000);
  };

  // Success state
  if (isComplete) {
    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto">
          {/* Main Container */}
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] overflow-hidden">
            {/* Header with Teal Background */}
            <div className="bg-[#2F9CC5] text-white p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-medium mb-1">Appointment Confirmed</h2>
                  <p className="text-white/90">Confirmation #: B2S-614360</p>
                </div>
                <span className="px-3 py-1 bg-white text-[#2F9CC5] rounded text-sm font-medium">
                  CONFIRMED
                </span>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6">
              {/* Email Confirmation Messages */}
              <div className="mb-6 space-y-3">
                <div className="flex gap-3 p-3 bg-[#E8F4F8] rounded-lg border border-[#2F9CC5]/20">
                  <Mail size={20} className="text-[#2F9CC5] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#1F6FA9]">
                    A confirmation email has been sent to your registered email address containing these details, your appointment ID, and special instructions for the day of the clinic.
                  </p>
                </div>
                <div className="flex gap-3 p-3 bg-[#E8F4F8] rounded-lg border border-[#2F9CC5]/20">
                  <Mail size={20} className="text-[#2F9CC5] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#1F6FA9]">
                    You can schedule all children for the same appointment time if the same time slot is available.
                  </p>
                </div>
              </div>

              {/* Patient Details and Appointment ID */}
              <div className="mb-6">
                <h3 className="text-xs font-medium text-[#58595B]/70 uppercase tracking-wider mb-3">
                  PATIENT DETAILS
                </h3>
                <div className="flex items-start justify-between gap-6">
                  <div className="flex-1">
                    <h4 className="text-xl text-[#1F6FA9] font-medium mb-1">asdf fghj</h4>
                    <p className="text-sm text-[#58595B]/70">Service: School Physical Only</p>
                  </div>
                  <div className="border-2 border-[#2F9CC5] rounded-lg p-4 text-center min-w-[140px]">
                    <p className="text-xs text-[#58595B]/70 mb-2">APPOINTMENT ID</p>
                    <p className="text-2xl font-bold text-[#1F6FA9]">B2S-<br />614360</p>
                    <p className="text-xs text-[#58595B]/70 mt-2">Show this ID at check-in</p>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <Calendar size={20} className="text-[#2F9CC5] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-medium text-[#1F6FA9] mb-0.5">18 July 2026</p>
                    <p className="text-xs text-[#58595B]/70">Date</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-[#2F9CC5] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-medium text-[#1F6FA9] mb-0.5">11AM</p>
                    <p className="text-xs text-[#58595B]/70">Please arrive 15 mins early</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-[#2F9CC5] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-medium text-[#1F6FA9] mb-0.5">Ruskin – Lennard High School</p>
                    <p className="text-xs text-[#58595B]/70">2342 Shell Point Rd E, Ruskin 33570</p>
                  </div>
                </div>
              </div>

              {/* Special Instructions */}
              <div className="bg-[#FFF9E6] border border-[#F05A28]/20 rounded-lg p-4 mb-6">
                <h4 className="text-sm font-medium text-[#1F6FA9] mb-3">Special Instructions</h4>
                <ul className="space-y-2 text-sm text-[#58595B]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#F05A28] mt-1">•</span>
                    <span>Bring a valid photo ID for the parent/guardian.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F05A28] mt-1">•</span>
                    <span>Bring any previous immunization records if available.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F05A28] mt-1">•</span>
                    <span>Children must be accompanied by a parent or legal guardian.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F05A28] mt-1">•</span>
                    <span>Please arrive 15 minutes prior to your scheduled time.</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button 
                  onClick={() => navigate('/parent/dashboard')}
                  className="flex-1 px-6 py-3 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors"
                >
                  Add Child
                </button>
                <button 
                  onClick={() => navigate('/parent/appointments')}
                  className="flex-1 px-6 py-3 bg-white text-[#58595B] border-2 border-[#58595B] rounded-lg hover:bg-[#F5F5F5] transition-colors"
                >
                  View Appointments
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-[#58595B] mb-2">Payment</h2>
          <p className="text-[#58595B]/70">Complete your appointment booking</p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
              <h3 className="text-[#58595B] mb-6">Payment Information</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Payment Method */}
                <div>
                  <label className="block text-[#58595B] mb-2">
                    Payment Method <span className="text-[#F05A28]">*</span>
                  </label>
                  <CustomSelect
                    options={paymentMethodOptions}
                    value={formData.paymentMethod}
                    onChange={(value) => handleChange('paymentMethod', value)}
                    placeholder="Select payment method"
                  />
                </div>

                {formData.paymentMethod &&
                  (formData.paymentMethod === 'credit-card' ||
                    formData.paymentMethod === 'debit-card') && (
                    <>
                      {/* Card Number */}
                      <div>
                        <label className="block text-[#58595B] mb-2">
                          Card Number <span className="text-[#F05A28]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.cardNumber}
                          onChange={(e) => handleChange('cardNumber', e.target.value)}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                          required
                        />
                      </div>

                      {/* Cardholder Name */}
                      <div>
                        <label className="block text-[#58595B] mb-2">
                          Cardholder Name <span className="text-[#F05A28]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.cardName}
                          onChange={(e) => handleChange('cardName', e.target.value)}
                          placeholder="Name on card"
                          className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                          required
                        />
                      </div>

                      {/* Expiry & CVV */}
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[#58595B] mb-2">
                            Expiry Date <span className="text-[#F05A28]">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.expiryDate}
                            onChange={(e) => handleChange('expiryDate', e.target.value)}
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[#58595B] mb-2">
                            CVV <span className="text-[#F05A28]">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.cvv}
                            onChange={(e) => handleChange('cvv', e.target.value)}
                            placeholder="123"
                            maxLength={4}
                            className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}

                {formData.paymentMethod === 'insurance' && (
                  <div className="p-4 bg-[#2F9CC5]/10 rounded-lg">
                    <p className="text-sm text-[#58595B]">
                      Your insurance information from your profile will be used for this
                      appointment.
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    onClick={() => navigate('/parent/schedule')}
                    variant="outline"
                    className="flex-1 py-3"
                    disabled={isProcessing}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 py-3"
                    disabled={!formData.paymentMethod || isProcessing}
                  >
                    {isProcessing ? 'Processing...' : 'Complete Payment'}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-span-1">
            <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 sticky top-8">
              <h3 className="text-[#58595B] mb-6">Appointment Summary</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-[rgba(88,89,91,0.2)]">
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">Service</p>
                  <p className="text-[#58595B]">Physical Examination</p>
                </div>
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">Location</p>
                  <p className="text-[#58595B]">Lincoln Elementary School</p>
                </div>
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">Date & Time</p>
                  <p className="text-[#58595B]">Aug 15, 2026 at 10:00 AM</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#58595B]">Service Fee</span>
                  <span className="text-[#58595B]">$25.00</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[rgba(88,89,91,0.2)]">
                  <span className="text-[#58595B]">Total</span>
                  <span className="text-[#58595B]">$25.00</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-[#F5F5F5] rounded-lg">
                <div className="flex items-start gap-2">
                  <CreditCard size={16} className="text-[#2F9CC5] mt-0.5" />
                  <p className="text-xs text-[#58595B]/70">
                    Your payment information is secure and encrypted.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}