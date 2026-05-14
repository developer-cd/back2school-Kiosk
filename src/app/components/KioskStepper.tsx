interface KioskStepperProps {
  currentStep: number;
  totalSteps?: number;
}

export function KioskStepper({ currentStep, totalSteps = 9 }: KioskStepperProps) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
        <div
          key={step}
          className={`w-3 h-3 rounded-full transition-all ${
            step < currentStep
              ? 'bg-[#8CC63F]'
              : step === currentStep
              ? 'bg-[#2F9CC5] scale-150'
              : 'bg-[rgba(88,89,91,0.2)]'
          }`}
        />
      ))}
    </div>
  );
}
