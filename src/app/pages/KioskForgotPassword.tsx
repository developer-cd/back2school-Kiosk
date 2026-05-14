import React, { useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { ArrowLeft } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { Modal } from '../components/Modal';
import { useAppDispatch } from '../store/hooks';
import { forgotPasswordThunk } from '../store/passwordThunks';
import { toastError, toastSuccess } from '../utils/toast';
import { useKioskT } from '../i18n/useKioskT';

interface KioskForgotPasswordProps {
  onNavigate: (page: string) => void;
}

export default function KioskForgotPassword({ onNavigate }: KioskForgotPasswordProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [tempPassword, setTempPassword] = useState<string | null>(null);

  const canSubmit = useMemo(() => /^\S+@\S+\.\S+$/.test(email.trim()), [email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    const res = await dispatch(forgotPasswordThunk({ email: email.trim() }));
    setSubmitting(false);

    if (forgotPasswordThunk.rejected.match(res)) {
      toastError((res.payload as string) || t('forgotPassword.toastError'));
      return;
    }

    setTempPassword(res.payload.tempPassword ?? null);
    toastSuccess(t('forgotPassword.toastSuccess'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        {/* Forgot Password Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto" />
          </div>

          <div className="text-center mb-10">
            <h1 className="text-[#58595B] mb-3 text-3xl">{t('forgotPassword.title')}</h1>
            <p className="text-xl text-[#58595B]/70">
              {t('forgotPassword.subtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
            {/* Email */}
            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('forgotPassword.email')} <span className="text-[#F05A28]">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('forgotPassword.emailPlaceholder')}
                className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                required
              />
            </div>

            {/* Generate Temporary Password */}
            <Button type="submit" className="w-full py-5 text-xl shadow-lg" disabled={!canSubmit || submitting}>
              {submitting ? t('common.generating') : t('forgotPassword.submit')}
            </Button>

            {/* Back to Login */}
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="w-full flex items-center justify-center gap-3 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors py-4 text-lg"
            >
              <ArrowLeft size={24} />
              <span>{t('forgotPassword.backLogin')}</span>
            </button>
          </form>
        </div>
      </div>

      <Modal
        isOpen={Boolean(tempPassword)}
        onClose={() => setTempPassword(null)}
        title={t('forgotPassword.modalTitle')}
      >
        <div className="space-y-5">
          <p className="text-[#58595B]/70">
            {t('forgotPassword.modalBody')}
          </p>
          <div className="rounded-lg border-2 border-[rgba(88,89,91,0.2)] bg-[#F5F5F5] p-4">
            <div className="font-mono text-[#58595B] break-all text-lg">{tempPassword ?? ''}</div>
          </div>
          <div className="flex gap-4">
            <Button
              type="button"
              className="flex-1 py-4 text-lg"
              onClick={() => void navigator.clipboard?.writeText(tempPassword ?? '')}
              disabled={!tempPassword}
            >
              {t('common.copy')}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1 py-4 text-lg"
              onClick={() => setTempPassword(null)}
            >
              {t('common.close')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
