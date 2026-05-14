import { useState } from 'react';
import { Button } from '../components/Button';
import { ArrowLeft } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useKioskT } from '../i18n/useKioskT';

interface KioskResetCodeProps {
  onNavigate: (page: string) => void;
}

export default function KioskResetCode({ onNavigate }: KioskResetCodeProps) {
  const t = useKioskT();
  const [code, setCode] = useState(['', '', '', '', '', '']);

  const handleCodeChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`code-input-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-input-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to new password screen
    onNavigate('new-password');
  };

  const handleResend = () => {
    // Mock resend code
    alert(t('resetCode.resendAlert'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        {/* Reset Code Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto" />
          </div>

          <div className="text-center mb-10">
            <h1 className="text-[#58595B] mb-3 text-3xl">{t('resetCode.title')}</h1>
            <p className="text-xl text-[#58595B]/70">
              {t('resetCode.subtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
            {/* Code Input */}
            <div>
              <label className="block text-[#58595B] mb-4 text-lg text-center">
                {t('resetCode.label')} <span className="text-[#F05A28]">*</span>
              </label>
              <div className="flex justify-center gap-3">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-input-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-16 h-16 text-center text-2xl border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                    required
                  />
                ))}
              </div>
            </div>

            {/* Resend Code */}
            <div className="text-center">
              <p className="text-lg text-[#58595B]/70 mb-2">{t('resetCode.noCode')}</p>
              <button
                type="button"
                onClick={handleResend}
                className="text-lg text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors underline"
              >
                {t('resetCode.resend')}
              </button>
            </div>

            {/* Verify Button */}
            <Button type="submit" className="w-full py-5 text-xl shadow-lg">
              {t('resetCode.verify')}
            </Button>

            {/* Back */}
            <button
              type="button"
              onClick={() => onNavigate('forgot-password')}
              className="w-full flex items-center justify-center gap-3 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors py-4 text-lg"
            >
              <ArrowLeft size={24} />
              <span>{t('resetCode.back')}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
