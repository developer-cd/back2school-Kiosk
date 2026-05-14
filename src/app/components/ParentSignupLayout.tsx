import React from 'react';
import { Check } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

interface Step {
  number: number;
  label: string;
}

interface ParentSignupLayoutProps {
  currentStep: number;
  children: React.ReactNode;
}

const steps: Step[] = [
  { number: 1, label: 'Parent Details' },
  { number: 2, label: 'Eligibility' },
  { number: 3, label: 'Insurance' },
  { number: 4, label: 'Child Information' },
];

export function ParentSignupLayout({ currentStep, children }: ParentSignupLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <div className="bg-white border-b border-[rgba(88,89,91,0.2)]">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt="Project LINK Logo" className="h-12 w-auto" />
          </div>

          {/* Stepper */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                {/* Step */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      currentStep > step.number
                        ? 'bg-[#8CC63F] text-white'
                        : currentStep === step.number
                        ? 'bg-[#2F9CC5] text-white'
                        : 'bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)]'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check size={20} />
                    ) : (
                      <span className="text-sm">{step.number}</span>
                    )}
                  </div>
                  <span
                    className={`text-sm ${
                      currentStep >= step.number ? 'text-[#58595B]' : 'text-[#58595B]/40'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 transition-all ${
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
      <div className="max-w-4xl mx-auto px-6 py-8">{children}</div>
    </div>
  );
}
