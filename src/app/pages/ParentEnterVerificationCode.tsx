import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Phone } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

export default function ParentEnterVerificationCode() {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Get phone number from localStorage
  const savedData = localStorage.getItem('parentRegistrationData');
  const phoneNumber = savedData ? JSON.parse(savedData).primaryPhone : '(123) 456-7890';

  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste
      const pastedCode = value.slice(0, 6).split('');
      const newCode = [...code];
      pastedCode.forEach((char, i) => {
        if (index + i < 6) {
          newCode[index + i] = char;
        }
      });
      setCode(newCode);
      // Focus last filled input
      const lastIndex = Math.min(index + pastedCode.length - 1, 5);
      inputRefs.current[lastIndex]?.focus();
      return;
    }

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto advance to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const verificationCode = code.join('');
    if (verificationCode.length === 6) {
      // Navigate to payment page
      navigate('/parent/create-account/payment');
    }
  };

  const handleResend = () => {
    setCode(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    // Mock resend logic
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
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
              <div className="w-10 h-10 bg-[#2F9CC5] text-white rounded-full flex items-center justify-center">
                3
              </div>
              <span className="text-[#58595B]">Verification</span>
            </div>
            <div className="w-24 h-0.5 bg-[rgba(88,89,91,0.2)]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)] rounded-full flex items-center justify-center">
                4
              </div>
              <span className="text-[#58595B]/40">Payment</span>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-[#58595B] text-center mb-3">Verify Your Phone Number</h2>
            <p className="text-[#58595B]/70 text-center mb-8">
              Verify your phone number using a one-time SMS code.
            </p>

            {/* Verification Card */}
            <div className="bg-[#F5F5F5] rounded-lg p-8 mb-8">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center">
                  <Phone size={32} className="text-[#2F9CC5]" />
                </div>
                <div>
                  <p className="text-sm text-[#58595B]/70 mb-1">Sending code to</p>
                  <p className="text-[#58595B] text-xl">{phoneNumber}</p>
                </div>
              </div>

              {/* Code Input */}
              <div className="mb-6">
                <label className="block text-[#58595B] text-center mb-4">
                  Enter 6-digit verification code
                </label>
                <div className="flex gap-3 justify-center">
                  {code.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-14 h-14 text-center text-2xl border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#58595B]/70 text-center mt-3">
                  Didn't receive the code?{' '}
                  <button
                    type="button"
                    onClick={handleResend}
                    className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
                  >
                    Resend code
                  </button>
                </p>
              </div>

              {/* Verify Button */}
              <div className="flex justify-center">
                <Button
                  onClick={handleVerify}
                  disabled={code.join('').length !== 6}
                  className="px-12 py-3"
                >
                  Verify Code
                </Button>
              </div>
            </div>

            {/* Back to Registration */}
            <div className="text-center">
              <button
                onClick={() => navigate('/parent/create-account/registration')}
                className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
              >
                Back to Registration
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}