import React from 'react';
import { Check } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

interface Step {
  number: number;
  label: string;
}

interface PublicRegistrationLayoutProps {
  currentStep: number;
  children: React.ReactNode;
}

const steps: Step[] = [
  { number: 1, label: 'Pre-Registration' },
  { number: 2, label: 'Parent Registration' },
  { number: 3, label: 'Verification' },
];

export function PublicRegistrationLayout({ currentStep, children }: PublicRegistrationLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <div className="bg-white border-b border-[rgba(88,89,91,0.2)]">
        <div className="max-w-5xl mx-auto px-8 py-8">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto" />
            </div>
            <div>
              <h1 className="text-[#58595B] mb-1">Project LINK</h1>
              <p className="text-[#58595B]/70">Back2School Clinic Scheduler</p>
            </div>
          </div>

          {/* Stepper */}
          <div className="flex items-center justify-center max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                {/* Step */}
                <div className="flex flex-col items-center gap-3 min-w-[140px]">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      currentStep > step.number
                        ? 'bg-[#8CC63F] text-white'
                        : currentStep === step.number
                        ? 'bg-[#2F9CC5] text-white'
                        : 'bg-white text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)]'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check size={24} />
                    ) : (
                      <span>{step.number}</span>
                    )}
                  </div>
                  <span
                    className={`text-sm text-center ${
                      currentStep >= step.number ? 'text-[#58595B]' : 'text-[#58595B]/40'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mb-8 mx-2 transition-all ${
                      currentStep > step.number ? 'bg-[#8CC63F]' : 'bg-[rgba(88,89,91,0.2)]'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-8 py-12">{children}</div>
    </div>
  );
}
