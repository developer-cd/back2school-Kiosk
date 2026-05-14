import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { PublicRegistrationLayout } from '../components/PublicRegistrationLayout';
import { Button } from '../components/Button';
import { Smartphone, CheckCircle } from 'lucide-react';

export default function VerifyPhoneNumber() {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Get phone number from registration data
    const savedData = localStorage.getItem('parentRegistrationData');
    if (savedData) {
      const data = JSON.parse(savedData);
      setPhoneNumber(data.primaryPhone || '');
    }
    // Auto-focus first input on mount
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    // Only allow numbers
    if (value && !/^\d$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    const newCode = [...code];

    for (let i = 0; i < pastedData.length; i++) {
      if (/^\d$/.test(pastedData[i])) {
        newCode[i] = pastedData[i];
      }
    }

    setCode(newCode);
    setError('');

    // Focus last filled input or next empty
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const verificationCode = code.join('');

    if (verificationCode.length < 6) {
      setError('Please enter the complete verification code');
      return;
    }

    // Mock verification
    setIsVerified(true);

    // Redirect after success
    setTimeout(() => {
      navigate('/parent/dashboard');
    }, 2000);
  };

  const handleResend = () => {
    setCode(['', '', '', '', '', '']);
    setError('');
    inputRefs.current[0]?.focus();
    // Mock resend
    console.log('Code resent');
  };

  // Success Toast
  if (isVerified) {
    return (
      <PublicRegistrationLayout currentStep={3}>
        <div className="flex items-center justify-center min-h-[500px]">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-[#8CC63F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-[#8CC63F]" />
            </div>
            <h2 className="text-[#58595B] mb-3">Phone Verified Successfully!</h2>
            <p className="text-[#58595B]/70 mb-8">
              Your phone number has been verified. Redirecting you to complete your registration...
            </p>
          </div>
        </div>
      </PublicRegistrationLayout>
    );
  }

  return (
    <PublicRegistrationLayout currentStep={3}>
      <div className="flex items-center justify-center">
        <div className="w-full max-w-xl">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center">
              <Smartphone size={40} className="text-[#2F9CC5]" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-[#58595B] mb-3">Verify Your Phone Number</h2>
            <p className="text-[#58595B]/70">
              Verify your phone number using a one-time SMS code.
            </p>
          </div>

          {/* Verification Card */}
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Phone Number Display */}
              <div className="text-center pb-6 border-b border-[rgba(88,89,91,0.2)]">
                <p className="text-sm text-[#58595B]/70 mb-2">Sending code to</p>
                <p className="text-[#58595B]">{phoneNumber || '(XXX) XXX-XXXX'}</p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="px-4 py-3 bg-[#F05A28]/10 border border-[#F05A28]/20 rounded-lg text-sm text-[#F05A28] text-center">
                  {error}
                </div>
              )}

              {/* Code Input */}
              <div>
                <label className="block text-[#58595B] mb-4 text-center">
                  Enter 6-digit verification code
                </label>
                <div className="flex gap-3 justify-center">
                  {code.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={index === 0 ? handlePaste : undefined}
                      className="w-14 h-16 text-center text-xl border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    />
                  ))}
                </div>
                <p className="text-xs text-[#58595B]/60 text-center mt-3">
                  Enter the code sent to your phone via SMS
                </p>
              </div>

              {/* Verify Button */}
              <Button type="submit" className="w-full py-3">
                Verify Code
              </Button>

              {/* Resend Code */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
                >
                  Resend Code
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </PublicRegistrationLayout>
  );
}