import { Button } from '../components/Button';
import { UserPlus, LogIn } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useKioskT } from '../i18n/useKioskT';

interface KioskAccountOptionsProps {
  onNavigate: (page: string) => void;
}

export default function KioskAccountOptions({ onNavigate }: KioskAccountOptionsProps) {
  const t = useKioskT();
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto" />
          </div>

          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-[#58595B] mb-4 text-4xl">{t('accountOptions.title')}</h1>
            <p className="text-[#58595B]/70 text-2xl">
              {t('accountOptions.subtitle')}
            </p>
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            {/* Create Account */}
            <button
              onClick={() => onNavigate('pre-registration')}
              className="bg-gradient-to-br from-[#2F9CC5] to-[#1F6FA9] text-white rounded-2xl p-12 hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <UserPlus size={64} className="mx-auto mb-6" />
              <h2 className="text-3xl mb-3">{t('accountOptions.createTitle')}</h2>
              <p className="text-xl text-white/90">{t('accountOptions.createSubtitle')}</p>
            </button>

            {/* Login */}
            <button
              onClick={() => onNavigate('login')}
              className="bg-gradient-to-br from-[#8CC63F] to-[#6FA830] text-white rounded-2xl p-12 hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <LogIn size={64} className="mx-auto mb-6" />
              <h2 className="text-3xl mb-3">{t('accountOptions.loginTitle')}</h2>
              <p className="text-xl text-white/90">{t('accountOptions.loginSubtitle')}</p>
            </button>
          </div>

          {/* Back to Language Selection */}
          <div className="text-center">
            <button
              onClick={() => onNavigate('welcome')}
              className="text-[#2F9CC5] hover:text-[#1F6FA9] text-xl transition-colors underline"
            >
              {t('accountOptions.backLanguage')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
