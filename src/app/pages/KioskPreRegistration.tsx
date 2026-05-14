import { useState } from 'react';
import { Button } from '../components/Button';
import { AlertTriangle } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { RegistrationStepper } from '../components/RegistrationStepper';
import { useKioskT } from '../i18n/useKioskT';

interface KioskPreRegistrationProps {
  onNavigate: (page: string) => void;
}

export default function KioskPreRegistration({ onNavigate }: KioskPreRegistrationProps) {
  const t = useKioskT();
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
    onNavigate('parent-registration');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-5xl">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo and Title */}
          <div className="text-center mb-10">
            <img
              src={logoImage}
              alt={t('logo.alt')}
              className="h-20 w-auto mx-auto mb-6"
            />
            <h1 className="text-[#58595B] mb-2 text-3xl">{t('scheduler.title')}</h1>
          </div>

          {/* Progress Stepper */}
          <RegistrationStepper currentStep={1} />

          {/* Content */}
          <div>
            <h2 className="text-[#58595B] text-center mb-5 text-2xl">
              {t('preReg.questionTitle')}
            </h2>
            <p className="text-[#58595B] text-center mb-10 text-lg">
              {t('preReg.questionIntro')}
            </p>

            {/* Question Card */}
            <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-10 mb-8 shadow-inner">
              <p className="text-[#58595B] text-center mb-8 text-lg leading-relaxed">
                {t('preReg.statement')}
              </p>

              {/* Answer Buttons */}
              <div className="flex gap-5 justify-center">
                <Button
                  onClick={() => handleAnswer('yes')}
                  className="px-16 py-4 text-xl shadow-lg"
                >
                  {t('common.yes')}
                </Button>
                <Button
                  onClick={() => handleAnswer('not-sure')}
                  variant="outline"
                  className="px-16 py-4 text-xl border-2 shadow-lg"
                >
                  {t('common.notSure')}
                </Button>
                <Button
                  onClick={() => handleAnswer('no')}
                  variant="outline"
                  className="px-16 py-4 text-xl border-2 shadow-lg"
                >
                  {t('common.no')}
                </Button>
              </div>
            </div>

            {/* Warning Message */}
            {showWarning && (
              <div className="bg-[#FFF3CD] border-2 border-[#FFEC99] rounded-xl p-8 mb-8 shadow-md">
                <div className="flex gap-5">
                  <AlertTriangle className="h-8 w-8 text-[#F05A28] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-[#58595B] text-xl mb-3">{t('preReg.warningTitle')}</h3>
                    <p className="text-[#58595B] text-lg leading-relaxed">
                      {t('preReg.warningBody')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Continue Button */}
            {selectedAnswer && selectedAnswer !== 'no' && (
              <div className="flex justify-center mb-8">
                <Button onClick={handleContinue} className="px-20 py-4 text-xl shadow-lg">
                  {t('preReg.continueReg')}
                </Button>
              </div>
            )}

            {/* Start Over Button for "No" */}
            {selectedAnswer === 'no' && (
              <div className="flex justify-center mb-8">
                <Button onClick={() => onNavigate('welcome')} className="px-20 py-4 text-xl shadow-lg">
                  {t('preReg.startOver')}
                </Button>
              </div>
            )}

            {/* Back to Login */}
            <div className="text-center">
              <button
                onClick={() => onNavigate('account-options')}
                className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors text-lg underline"
              >
                {t('preReg.backLogin')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
