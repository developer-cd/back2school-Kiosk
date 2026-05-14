import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { AlertTriangle } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

export default function ParentPreRegistration() {
  const navigate = useNavigate();
  const [selectedAnswer, setSelectedAnswer] = useState<'yes' | 'not-sure' | 'no' | null>(null);
  const [showWarning, setShowWarning] = useState(false);

  const handleAnswer = (answer: 'yes' | 'not-sure' | 'no') => {
    setSelectedAnswer(answer);
    if (answer === 'no') {
      setShowWarning(true);
    } else {
      setShowWarning(false);
    }
  };

  const handleContinue = () => {
    navigate('/parent/create-account/registration');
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
              <div className="w-10 h-10 bg-[#2F9CC5] text-white rounded-full flex items-center justify-center">
                1
              </div>
              <span className="text-[#58595B]">Pre-Registration</span>
            </div>
            <div className="w-24 h-0.5 bg-[rgba(88,89,91,0.2)]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)] rounded-full flex items-center justify-center">
                2
              </div>
              <span className="text-[#58595B]/40">Parent Registration</span>
            </div>
            <div className="w-24 h-0.5 bg-[rgba(88,89,91,0.2)]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)] rounded-full flex items-center justify-center">
                3
              </div>
              <span className="text-[#58595B]/40">Verification</span>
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
            <h2 className="text-[#58595B] text-center mb-4">
              Does Your Child Need Back-to-School Clinic Services?
            </h2>
            <p className="text-[#58595B] text-center mb-8">
              Please review the statement below and select the option that best describes your
              child's current school enrollment and immunization status.
            </p>

            {/* Question Card */}
            <div className="bg-[#F5F5F5] rounded-lg p-8 mb-8">
              <p className="text-[#58595B] text-center mb-6">
                Is your child enrolling in a Hillsborough County Public or Charter School for the
                first time, OR does your child need vaccines and/or an updated Florida School
                Immunization Form (DH-680) for school enrollment?
              </p>

              {/* Answer Buttons */}
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => handleAnswer('yes')}
                  className="px-12 py-3"
                >
                  Yes
                </Button>
                <Button
                  onClick={() => handleAnswer('not-sure')}
                  variant="outline"
                  className="px-12 py-3"
                >
                  Not Sure
                </Button>
                <Button
                  onClick={() => handleAnswer('no')}
                  variant="outline"
                  className="px-12 py-3"
                >
                  No
                </Button>
              </div>
            </div>

            {/* Warning Message */}
            {showWarning && (
              <div className="bg-[#FFF3CD] border border-[#FFEC99] rounded-lg p-6 mb-8">
                <div className="flex gap-4">
                  <AlertTriangle className="h-6 w-6 text-[#F05A28] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-[#58595B] font-medium mb-2">Service May Not Be Needed</h3>
                    <p className="text-[#58595B]">
                      Based on your selection, your child may not need services through the Back-2-School Health Clinic. If you believe this is incorrect, you may continue with registration.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Continue Button - Show for all answers */}
            {selectedAnswer && (
              <div className="flex justify-center mb-6">
                <Button onClick={handleContinue} className="px-12 py-3">
                  Continue with Registration
                </Button>
              </div>
            )}

            {/* Back to Login */}
            <div className="text-center">
              <button
                onClick={() => navigate('/parent/login')}
                className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
              >
                Back to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}