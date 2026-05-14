import { useEffect } from 'react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { RegistrationStepper } from '../components/RegistrationStepper';
import { useKioskT } from '../i18n/useKioskT';

interface KioskPaymentConfirmationProps {
  onNavigate: (page: string) => void;
}

export default function KioskPaymentConfirmation({ onNavigate }: KioskPaymentConfirmationProps) {
  const t = useKioskT();
  useEffect(() => {
    const timer = setTimeout(() => {
      onNavigate('dashboard');
    }, 3000);

    return () => clearTimeout(timer);
  }, [onNavigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-5xl">
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo */}
          <div className="text-center mb-10">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto mx-auto mb-6" />
            <h1 className="text-[#58595B] text-3xl">{t('scheduler.title')}</h1>
          </div>

          {/* Stepper - All completed */}
          <RegistrationStepper currentStep={5} />

          {/* Success Icon */}
          <div className="flex justify-center mb-10">
            <div className="w-40 h-40 bg-[#E8F8ED] rounded-full flex items-center justify-center">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="35" stroke="#8CC63F" strokeWidth="4" />
                  <path
                    d="M25 40L35 50L55 30"
                    stroke="#8CC63F"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Success Message */}
          <div className="text-center mb-8">
            <h2 className="text-[#58595B] mb-4 text-3xl">{t('paymentConfirm.title')}</h2>
            <p className="text-[#58595B]/70 text-xl mb-3">
              {t('paymentConfirm.body1')}
            </p>
            <p className="text-[#58595B]/70 text-lg">{t('paymentConfirm.body2')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
