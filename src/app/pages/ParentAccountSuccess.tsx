import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

export default function ParentAccountSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto redirect to dashboard after 3 seconds
    const timer = setTimeout(() => {
      navigate('/parent/dashboard');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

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
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Verification</span>
            </div>
            <div className="w-24 h-0.5 bg-[#8CC63F]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Payment</span>
            </div>
          </div>

          {/* Success Content */}
          <div className="text-center py-8">
            <div className="w-24 h-24 bg-[#8CC63F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={56} className="text-[#8CC63F]" />
            </div>
            <h2 className="text-[#58595B] mb-4">Account Created Successfully!</h2>
            <p className="text-[#58595B]/70 mb-2">
              Your parent account has been verified and is now active.
            </p>
            <p className="text-[#58595B]/70">Redirecting you to dashboard...</p>
          </div>
        </div>
      </div>
    </div>
  );
}