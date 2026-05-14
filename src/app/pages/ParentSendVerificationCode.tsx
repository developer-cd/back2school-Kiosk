import React from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Phone } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

export default function ParentSendVerificationCode() {
  const navigate = useNavigate();

  // Get phone number from localStorage
  const savedData = localStorage.getItem('parentRegistrationData');
  const phoneNumber = savedData ? JSON.parse(savedData).primaryPhone : '(123) 456-7890';

  const handleSendCode = () => {
    // Mock sending code
    navigate('/parent/create-account/enter-code');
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

            {/* Phone Number Display */}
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

              {/* Send Button */}
              <div className="flex justify-center">
                <Button onClick={handleSendCode} className="px-12 py-3">
                  Send Verification Code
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