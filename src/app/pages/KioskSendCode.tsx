import { Button } from '../components/Button';
import { Phone } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { RegistrationStepper } from '../components/RegistrationStepper';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { parentSignupSendOtpThunk } from '../store/parentSignupThunks';
import { patchFlags } from '../store/parentSignupSlice';
import { toastError, toastSuccess } from '../utils/toast';
import { useKioskT } from '../i18n/useKioskT';

interface KioskSendCodeProps {
  onNavigate: (page: string) => void;
}

export default function KioskSendCode({ onNavigate }: KioskSendCodeProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const email = useAppSelector(s => s.parentSignup.data.email);
  const phoneNumber = useAppSelector(s => s.parentSignup.data.phone);

  const handleSendCode = async () => {
    const res = await dispatch(parentSignupSendOtpThunk({ email, phone: phoneNumber }));
    if (parentSignupSendOtpThunk.fulfilled.match(res) && res.payload.sent) {
      dispatch(patchFlags({ otpSent: true }));
      toastSuccess(t('sendCode.toastSent', undefined, { phone: phoneNumber }));
      onNavigate('verification');
    } else {
      toastError((res.payload as string) || t('sendCode.toastError'));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-5xl">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo and Title */}
          <div className="text-center mb-10">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto mx-auto mb-6" />
            <h1 className="text-[#58595B] mb-2 text-3xl">{t('scheduler.title')}</h1>
          </div>

          {/* Progress Stepper */}
          <RegistrationStepper currentStep={3} />

          {/* Content */}
          <div>
            <h2 className="text-[#58595B] text-center mb-4 text-2xl">{t('sendCode.title')}</h2>
            <p className="text-[#58595B]/70 text-center mb-10 text-lg">
              {t('sendCode.subtitle')}
            </p>

            {/* Phone Number Display */}
            <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-10 mb-8 shadow-inner">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#2F9CC5] to-[#1F6FA9] rounded-full flex items-center justify-center shadow-lg">
                    <Phone size={40} className="text-white" />
                  </div>
                </div>
                <p className="text-[#58595B]/70 mb-2 text-lg">{t('sendCode.sendingTo')}</p>
                <p className="text-[#2F9CC5] text-3xl font-mono">{phoneNumber}</p>
              </div>

              {/* Send Button */}
              <div className="flex justify-center">
                <Button onClick={handleSendCode} className="px-16 py-4 text-xl shadow-lg">
                  {t('sendCode.sendBtn')}
                </Button>
              </div>
            </div>

            {/* Back to Registration */}
            <div className="text-center">
              <button
                onClick={() => onNavigate('parent-registration')}
                className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors text-lg underline"
              >
                {t('sendCode.backReg')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
