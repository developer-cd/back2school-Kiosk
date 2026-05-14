import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { CreditCard, CheckCircle, DollarSign } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

const paymentMethodOptions = [
  { value: 'credit-card', label: 'Credit Card' },
  { value: 'debit-card', label: 'Debit Card' },
];

export default function RegistrationPayment() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [formData, setFormData] = useState({
    paymentMethod: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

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

      // Redirect to dashboard after success
      setTimeout(() => {
        navigate('/parent/dashboard');
      }, 3000);
    }, 2000);
  };

  // Success state
  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-12">
            {/* Logo */}
            <div className="text-center mb-8">
              <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto mx-auto mb-4" />
              <h1 className="text-[#58595B] mb-2">Back2School Clinic Scheduler</h1>
            </div>

            {/* Success Content */}
            <div className="text-center">
              <div className="w-20 h-20 bg-[#8CC63F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-[#8CC63F]" />
              </div>
              <h2 className="text-[#58595B] mb-3">Payment Successful!</h2>
              <p className="text-[#58595B]/70 mb-2">
                Your registration fee has been processed successfully.
              </p>
              <p className="text-[#58595B]/70 mb-8">
                You can now access your parent portal and schedule appointments.
              </p>
              <div className="bg-[#F5F5F5] rounded-lg p-4 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-[#58595B]">Registration Fee</span>
                  <span className="text-[#58595B] font-medium">$10.00</span>
                </div>
              </div>
              <p className="text-sm text-[#58595B]/70">Redirecting you to your dashboard...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-8">
      <div className="max-w-4xl mx-auto">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto mx-auto mb-4" />
          <h1 className="text-[#58595B] mb-2">Back2School Clinic Scheduler</h1>
          <p className="text-[#58595B]/70">Complete your registration</p>
        </div>

        {/* Progress Stepper */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-8">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Pre-Registration</span>
            </div>
            <div className="w-16 h-0.5 bg-[#8CC63F]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Parent Registration</span>
            </div>
            <div className="w-16 h-0.5 bg-[#8CC63F]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Verification</span>
            </div>
            <div className="w-16 h-0.5 bg-[#2F9CC5]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2F9CC5] text-white rounded-full flex items-center justify-center">
                4
              </div>
              <span className="text-[#58595B]">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
              <div className="mb-6">
                <h2 className="text-[#58595B] mb-2">Registration Payment</h2>
                <p className="text-[#58595B]/70">
                  Complete your registration by paying the one-time setup fee.
                </p>
              </div>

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

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    className="w-full py-3"
                    disabled={!formData.paymentMethod || isProcessing}
                  >
                    {isProcessing ? 'Processing Payment...' : 'Complete Payment'}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="col-span-1">
            <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 sticky top-8">
              <h3 className="text-[#58595B] mb-6">Payment Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="p-4 bg-[#F5F5F5] rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <DollarSign size={20} className="text-[#2F9CC5]" />
                    <h4 className="text-[#58595B]">Registration Fee</h4>
                  </div>
                  <p className="text-sm text-[#58595B]/70">
                    One-time fee to activate your parent account and access the clinic scheduling system.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pb-4 mb-4 border-b border-[rgba(88,89,91,0.2)]">
                <div className="flex justify-between">
                  <span className="text-[#58595B]">Registration Fee</span>
                  <span className="text-[#58595B]">$10.00</span>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <span className="text-[#58595B] font-medium">Total Amount</span>
                <span className="text-[#58595B] font-medium text-lg">$10.00</span>
              </div>

              <div className="p-4 bg-[#F5F5F5] rounded-lg">
                <div className="flex items-start gap-2">
                  <CreditCard size={16} className="text-[#2F9CC5] mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-[#58595B]/70">
                    Your payment information is secure and encrypted. This is a one-time fee.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-[#2F9CC5]/10 rounded-lg">
                <p className="text-xs text-[#58595B]">
                  <strong>Note:</strong> After payment, you'll be able to register your children and schedule appointments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
