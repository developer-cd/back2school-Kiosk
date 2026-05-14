import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { CreditCard, Lock } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

export default function ParentCreateAccountPayment() {
  const navigate = useNavigate();
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: '',
  });

  const handleChange = (field: string, value: string) => {
    setPaymentData((prev) => ({ ...prev, [field]: value }));
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted;
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock payment processing
    localStorage.setItem('paymentCompleted', 'true');
    navigate('/parent/create-account/success');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] py-8 px-8">
      <div className="w-full max-w-4xl mx-auto">
        {/* Main Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-10">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto mx-auto mb-4" />
            <h1 className="text-[#58595B] mb-2">Back2School Clinic Scheduler</h1>
          </div>

          {/* Progress Stepper */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Pre-Registration</span>
            </div>
            <div className="w-24 h-0.5 bg-[#8CC63F]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Parent Registration</span>
            </div>
            <div className="w-24 h-0.5 bg-[#8CC63F]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Verification</span>
            </div>
            <div className="w-24 h-0.5 bg-[#8CC63F]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2F9CC5] text-white rounded-full flex items-center justify-center">
                4
              </div>
              <span className="text-[#58595B]">Payment</span>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-[#58595B] text-center mb-3">Complete Your Payment</h2>
            <p className="text-[#58595B]/70 text-center mb-8">
              Secure payment processing to finalize your account setup
            </p>

            {/* Payment Form */}
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
              <div className="bg-[#F5F5F5] rounded-lg p-8 mb-8">
                {/* Secure Badge */}
                <div className="flex items-center justify-center gap-2 mb-8 pb-6 border-b border-[rgba(88,89,91,0.2)]">
                  <Lock size={20} className="text-[#8CC63F]" />
                  <span className="text-sm text-[#58595B]">Secure Payment Processing</span>
                </div>

                <div className="space-y-6">
                  {/* Cardholder Name */}
                  <div>
                    <label className="block text-[#58595B] mb-2">
                      Cardholder Name <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="text"
                      value={paymentData.cardholderName}
                      onChange={(e) => handleChange('cardholderName', e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                    />
                  </div>

                  {/* Card Number */}
                  <div>
                    <label className="block text-[#58595B] mb-2">
                      Card Number <span className="text-[#F05A28]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={paymentData.cardNumber}
                        onChange={(e) => {
                          const formatted = formatCardNumber(e.target.value);
                          if (formatted.replace(/\s/g, '').length <= 16) {
                            handleChange('cardNumber', formatted);
                          }
                        }}
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 pr-12 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                        required
                      />
                      <CreditCard
                        size={20}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#58595B]/40"
                      />
                    </div>
                  </div>

                  {/* Expiry Date and CVV */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[#58595B] mb-2">
                        Expiry Date <span className="text-[#F05A28]">*</span>
                      </label>
                      <input
                        type="text"
                        value={paymentData.expiryDate}
                        onChange={(e) => {
                          const formatted = formatExpiryDate(e.target.value);
                          if (formatted.length <= 5) {
                            handleChange('expiryDate', formatted);
                          }
                        }}
                        placeholder="MM/YY"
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
                        value={paymentData.cvv}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '');
                          if (value.length <= 3) {
                            handleChange('cvv', value);
                          }
                        }}
                        placeholder="123"
                        className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Amount Display */}
                  <div className="bg-white rounded-lg p-6 border-2 border-[rgba(88,89,91,0.2)] mt-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#58595B]">Registration Fee</span>
                      <span className="text-[#58595B]">$25.00</span>
                    </div>
                    <div className="border-t border-[rgba(88,89,91,0.2)] pt-3 mt-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[#58595B] font-medium">Total Amount</span>
                        <span className="text-[#2F9CC5] text-xl font-medium">$25.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  type="button"
                  onClick={() => navigate('/parent/create-account/enter-code')}
                  variant="outline"
                  className="flex-1 py-3"
                >
                  Back
                </Button>
                <Button type="submit" className="flex-1 py-3">
                  Complete Payment
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
