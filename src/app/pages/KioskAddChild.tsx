import { Button } from '../components/Button';
import { UserPlus, LogOut } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchChildrenThunk } from '../store/childrenThunks';
import { useKioskT } from '../i18n/useKioskT';
import { useKioskChildLimit } from '../hooks/useKioskChildLimit';

interface KioskAddChildProps {
  onNavigate: (page: string) => void;
}

export default function KioskAddChild({ onNavigate }: KioskAddChildProps) {
  const dispatch = useAppDispatch();
  const token = useAppSelector(s => s.auth.token);
  const t = useKioskT();
  const { canAddChild } = useKioskChildLimit();

  useEffect(() => {
    if (!token) return;
    void dispatch(fetchChildrenThunk());
  }, [dispatch, token]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-5xl mx-auto">
        {/* Header with Logo and Navigation */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <img src={logoImage} alt={t('logo.alt')} className="h-16 w-auto" />
            <div className="flex gap-4">
              <Button
                onClick={() => onNavigate('dashboard')}
                variant="outline"
                className="px-6 py-3 text-lg border-2"
              >
                {t('addChild.backDashboard')}
              </Button>
              <Button
                onClick={() => onNavigate('welcome')}
                variant="outline"
                className="flex items-center gap-3 px-6 py-3 text-lg border-2"
              >
                <LogOut size={24} />
                {t('common.logout')}
              </Button>
            </div>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-16">
          <div className="text-center max-w-3xl mx-auto">
            {/* Icon */}
            <div className="w-24 h-24 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <UserPlus size={48} className="text-[#2F9CC5]" />
            </div>

            {/* Title */}
            <h2 className="text-[#58595B] mb-6 text-3xl">{t('addChild.title')}</h2>

            {/* Instructions */}
            <p className="text-[#58595B] mb-10 text-xl">
              {t('addChild.intro')}
            </p>

            {/* Explanation */}
            <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-2xl border-2 border-[rgba(88,89,91,0.2)] p-10 mb-10 text-left">
              <h3 className="text-[#58595B] mb-6 text-2xl">{t('addChild.needTitle')}</h3>
              <ul className="space-y-4 text-[#58595B] text-lg">
                <li className="flex items-start gap-4">
                  <span className="text-[#2F9CC5] text-2xl mt-1">•</span>
                  <span>{t('addChild.need1')}</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-[#2F9CC5] text-2xl mt-1">•</span>
                  <span>{t('addChild.need2')}</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-[#2F9CC5] text-2xl mt-1">•</span>
                  <span>{t('addChild.need3')}</span>
                </li>
              </ul>
            </div>

            {/* Time Estimate */}
            <p className="text-lg text-[#58595B]/70 mb-12">
              {t('addChild.timeEstimate')}
            </p>

            {!canAddChild ? (
              <p className="text-[#F05A28] text-lg mb-8 max-w-xl mx-auto">{t('common.childLimitReached')}</p>
            ) : null}

            {/* Action Buttons */}
            <div className="flex gap-6">
              <Button
                type="button"
                onClick={() => onNavigate('dashboard')}
                variant="outline"
                className="flex-1 py-5 text-xl border-2"
              >
                {t('common.cancel')}
              </Button>
              <Button
                type="button"
                onClick={() => onNavigate('child-step1')}
                disabled={!canAddChild}
                title={!canAddChild ? t('common.childLimitReached') : undefined}
                className="flex-1 py-5 text-xl shadow-lg"
              >
                {t('common.continue')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
