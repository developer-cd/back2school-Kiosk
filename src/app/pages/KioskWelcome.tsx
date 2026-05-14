import { Globe } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppDispatch } from '../store/hooks';
import { setLanguage } from '../store/kioskSlice';
import { useKioskT } from '../i18n/useKioskT';

interface KioskWelcomeProps {
  onNavigate: (page: string) => void;
}

export default function KioskWelcome({ onNavigate }: KioskWelcomeProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();

  const handleLanguageSelect = (language: 'en' | 'es') => {
    dispatch(setLanguage(language));
    onNavigate('account-options');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-3xl">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt={t('logo.alt')} className="h-24 w-auto" />
          </div>

          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-[#1F2937] mb-3 text-4xl">
              {t('welcome.title')}
            </h1>
            <h2 className="text-[#2F9CC5] text-3xl">
              {t('welcome.subtitle')}
            </h2>
          </div>

          {/* Language Selection */}
          <div className="grid grid-cols-2 gap-6">
            {/* English */}
            <button
              onClick={() => handleLanguageSelect('en')}
              className="group relative bg-gradient-to-br from-[#E8F4F8] to-white border-4 border-[#2F9CC5] rounded-2xl p-10 transition-all duration-300 hover:shadow-2xl hover:border-[#1F6FA9] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#2F9CC5]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <Globe className="w-16 h-16 text-[#2F9CC5] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-3xl text-[#2F9CC5] group-hover:text-[#1F6FA9] transition-colors duration-300">
                  {t('welcome.langEnglish')}
                </p>
              </div>
            </button>

            {/* Spanish */}
            <button
              onClick={() => handleLanguageSelect('es')}
              className="group relative bg-gradient-to-br from-[#E8F4F8] to-white border-4 border-[#1F6FA9] rounded-2xl p-10 transition-all duration-300 hover:shadow-2xl hover:border-[#2F9CC5] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1F6FA9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <Globe className="w-16 h-16 text-[#1F6FA9] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-3xl text-[#1F6FA9] group-hover:text-[#2F9CC5] transition-colors duration-300">
                  {t('welcome.langSpanish')}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
