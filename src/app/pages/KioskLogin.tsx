import { useState } from 'react';
import { Button } from '../components/Button';
import { ArrowLeft } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { KIOSK_LOGIN_ME_FAILED, KIOSK_LOGIN_PARENT_ONLY, loginThunk } from '../store/authThunks';
import { toastError, toastSuccess } from '../utils/toast';
import { useKioskT } from '../i18n/useKioskT';

interface KioskLoginProps {
  onNavigate: (page: string) => void;
}

export default function KioskLogin({ onNavigate }: KioskLoginProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const loggingIn = useAppSelector(s => s.auth.loggingIn);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [parentOnlyOpen, setParentOnlyOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const loginRes = await dispatch(loginThunk({ email, password }));
    if (!loginThunk.fulfilled.match(loginRes)) {
      const p = loginRes.payload as string | undefined;
      if (p === KIOSK_LOGIN_PARENT_ONLY) {
        setParentOnlyOpen(true);
        return;
      }
      if (p === KIOSK_LOGIN_ME_FAILED) {
        toastError(t('login.meFailed'));
        return;
      }
      toastError(p || t('login.toastInvalid'));
      return;
    }

    toastSuccess(t('login.toastSuccess'));
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto" />
          </div>

          <div className="text-center mb-10">
            <h1 className="text-[#58595B] mb-3 text-3xl">{t('login.title')}</h1>
            <p className="text-xl text-[#58595B]/70">{t('login.subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
            {/* Email */}
            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('login.email')} <span className="text-[#F05A28]">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('login.emailPlaceholder')}
                className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('login.password')} <span className="text-[#F05A28]">*</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('login.passwordPlaceholder')}
                className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                required
              />
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-lg text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors underline"
              >
                {t('login.forgotPassword')}
              </button>
            </div>

            {/* Login Button */}
            <Button type="submit" className="w-full py-5 text-xl shadow-lg" disabled={loggingIn}>
              {loggingIn ? t('common.loggingIn') : t('login.submit')}
            </Button>

            {/* Create Account */}
            <div className="text-center">
              <p className="text-lg text-[#58595B]/70 mb-3">{t('login.noAccount')}</p>
              <button
                type="button"
                onClick={() => onNavigate('pre-registration')}
                className="text-xl text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors underline"
              >
                {t('login.createAccount')}
              </button>
            </div>

            {/* Back to Welcome */}
            <button
              type="button"
              onClick={() => onNavigate('welcome')}
              className="w-full flex items-center justify-center gap-3 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors py-4 text-lg"
            >
              <ArrowLeft size={24} />
              <span>{t('login.backStart')}</span>
            </button>
          </form>
        </div>
      </div>

      {parentOnlyOpen ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kiosk-parent-only-title"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-10 border-2 border-[rgba(88,89,91,0.2)]">
            <h2 id="kiosk-parent-only-title" className="text-[#F05A28] text-2xl mb-4">
              {t('login.parentOnlyTitle')}
            </h2>
            <p className="text-[#58595B] text-lg mb-8">{t('login.parentOnlyBody')}</p>
            <Button type="button" className="w-full py-4 text-xl shadow-lg" onClick={() => setParentOnlyOpen(false)}>
              {t('login.parentOnlyOk')}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
