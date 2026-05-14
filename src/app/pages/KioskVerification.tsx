import { useState, useRef, useEffect } from 'react';
import { Button } from '../components/Button';
import { Phone } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { RegistrationStepper } from '../components/RegistrationStepper';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { parentSignupVerifyOtpThunk, parentSignupResendOtpThunk } from '../store/parentSignupThunks';
import { patchFlags } from '../store/parentSignupSlice';
import { toastError, toastSuccess } from '../utils/toast';
import { useKioskT } from '../i18n/useKioskT';

interface KioskVerificationProps {
  onNavigate: (page: string) => void;
}

export default function KioskVerification({ onNavigate }: KioskVerificationProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const email = useAppSelector(s => s.parentSignup.data.email);
  const phoneNumber = useAppSelector(s => s.parentSignup.data.phone);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      const pastedCode = value.slice(0, 6).split('');
      const newCode = [...code];
      pastedCode.forEach((char, i) => {
        if (index + i < 6) {
          newCode[index + i] = char;
        }
      });
      setCode(newCode);
      const lastIndex = Math.min(index + pastedCode.length - 1, 5);
      inputRefs.current[lastIndex]?.focus();
      return;
    }

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const verificationCode = code.join('');
    if (verificationCode.length === 6) {
      const res = await dispatch(parentSignupVerifyOtpThunk({ email, otp: verificationCode }));
      if (parentSignupVerifyOtpThunk.fulfilled.match(res) && res.payload.verified) {
        dispatch(patchFlags({ otpVerified: true }));
        toastSuccess(t('verify.toastVerified'));
        onNavigate('payment');
      } else {
        toastError((res.payload as string) || t('verify.toastInvalid'));
      }
    }
  };

  const handleResend = async () => {
    setCode(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    const res = await dispatch(parentSignupResendOtpThunk({ email, phone: phoneNumber }));
    if (parentSignupResendOtpThunk.fulfilled.match(res) && res.payload.sent) {
      toastSuccess(t('verify.toastResent', undefined, { phone: phoneNumber }));
    } else {
      toastError((res.payload as string) || t('verify.toastResendFail'));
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
            <h2 className="text-[#58595B] text-center mb-4 text-2xl">{t('verify.title')}</h2>
            <p className="text-[#58595B]/70 text-center mb-10 text-lg">
              {t('verify.subtitle')}
            </p>

            {/* Verification Card */}
            <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-10 mb-8 shadow-inner">
              <div className="flex items-center justify-center gap-5 mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-[#2F9CC5] to-[#1F6FA9] rounded-full flex items-center justify-center shadow-lg">
                  <Phone size={40} className="text-white" />
                </div>
                <div>
                  <p className="text-[#58595B]/70 mb-1 text-lg">{t('verify.sendingTo')}</p>
                  <p className="text-[#58595B] text-2xl">{phoneNumber}</p>
                </div>
              </div>

              {/* Code Input */}
              <div className="mb-8">
                <label className="block text-[#58595B] text-center mb-6 text-xl">
                  {t('verify.enterCode')}
                </label>
                <div className="flex gap-4 justify-center">
                  {code.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-16 h-20 text-center text-3xl border-2 border-[rgba(88,89,91,0.2)] rounded-xl bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                    />
                  ))}
                </div>
                <p className="text-[#58595B]/70 text-center mt-5 text-lg">
                  {t('verify.didNotReceive')}{' '}
                  <button
                    type="button"
                    onClick={handleResend}
                    className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors underline"
                  >
                    {t('verify.resend')}
                  </button>
                </p>
              </div>

              {/* Verify Button */}
              <div className="flex justify-center">
                <Button
                  onClick={handleVerify}
                  disabled={code.join('').length !== 6}
                  className="px-16 py-4 text-xl shadow-lg"
                >
                  {t('verify.verifyBtn')}
                </Button>
              </div>
            </div>

            {/* Back to Registration */}
            <div className="text-center">
              <button
                onClick={() => onNavigate('parent-registration')}
                className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors text-lg underline"
              >
                {t('verify.backReg')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
