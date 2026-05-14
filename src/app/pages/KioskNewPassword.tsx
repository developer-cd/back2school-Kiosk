import { useState } from 'react';
import { Button } from '../components/Button';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useKioskT } from '../i18n/useKioskT';

interface KioskNewPasswordProps {
  onNavigate: (page: string) => void;
}

export default function KioskNewPassword({ onNavigate }: KioskNewPasswordProps) {
  const t = useKioskT();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert(t('newPassword.mismatch'));
      return;
    }

    if (newPassword.length < 8) {
      alert(t('newPassword.tooShort'));
      return;
    }

    // Mock password reset success
    alert(t('newPassword.success'));
    onNavigate('login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        {/* New Password Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto" />
          </div>

          <div className="text-center mb-10">
            <h1 className="text-[#58595B] mb-3 text-3xl">{t('newPassword.title')}</h1>
            <p className="text-xl text-[#58595B]/70">
              {t('newPassword.subtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
            {/* New Password */}
            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('newPassword.new')} <span className="text-[#F05A28]">*</span>
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={t('newPassword.newPlaceholder')}
                  className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md pr-14"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#58595B]/50 hover:text-[#58595B] transition-colors"
                >
                  {showNewPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
              </div>
              <p className="text-sm text-[#58595B]/60 mt-2">
                {t('newPassword.hint')}
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('newPassword.confirm')} <span className="text-[#F05A28]">*</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={t('newPassword.confirmPlaceholder')}
                  className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md pr-14"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#58595B]/50 hover:text-[#58595B] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
              </div>
            </div>

            {/* Reset Password Button */}
            <Button type="submit" className="w-full py-5 text-xl shadow-lg">
              {t('newPassword.submit')}
            </Button>

            {/* Back */}
            <button
              type="button"
              onClick={() => onNavigate('reset-code')}
              className="w-full flex items-center justify-center gap-3 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors py-4 text-lg"
            >
              <ArrowLeft size={24} />
              <span>{t('newPassword.back')}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
