import { CheckCircle } from 'lucide-react';
import { useKioskT } from '../i18n/useKioskT';

interface RegistrationStepperProps {
  currentStep: number;
}

export function RegistrationStepper({ currentStep }: RegistrationStepperProps) {
  const t = useKioskT();
  const steps = [
    { number: 1, label: t('stepper.reg.preRegistration') },
    { number: 2, label: t('stepper.reg.parentRegistration') },
    { number: 3, label: t('stepper.reg.verification') },
    { number: 4, label: t('stepper.reg.payment') },
  ];
  return (
    <div className="flex items-center justify-center mb-10">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          {/* Step Circle */}
          <div className="flex flex-col items-center">
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center ${
                currentStep > step.number
                  ? 'bg-[#8CC63F]'
                  : currentStep === step.number
                  ? 'bg-[#2F9CC5]'
                  : 'bg-[rgba(88,89,91,0.2)]'
              }`}
            >
              {currentStep > step.number ? (
                <CheckCircle size={28} className="text-white" strokeWidth={2.5} />
              ) : currentStep === step.number ? (
                <span className="text-white text-xl">{step.number}</span>
              ) : (
                <span className="text-[#58595B]/40 text-xl">{step.number}</span>
              )}
            </div>
            <p
              className={`mt-2 text-sm ${
                currentStep >= step.number ? 'text-[#58595B]' : 'text-[#58595B]/50'
              }`}
            >
              {step.label}
            </p>
          </div>

          {/* Line between steps */}
          {index < steps.length - 1 && (
            <div
              className={`h-1 w-24 mx-2 ${
                currentStep > step.number ? 'bg-[#8CC63F]' : 'bg-[rgba(88,89,91,0.2)]'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
