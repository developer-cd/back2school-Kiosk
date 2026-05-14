import React from 'react';
import { Button } from '../components/Button';
import { Plus, Edit2, Eye, User, LogOut } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchChildrenThunk } from '../store/childrenThunks';
import { setSelectedChildId } from '../store/childrenSlice';
import { toastError } from '../utils/toast';
import { useKioskT, useKioskLocale } from '../i18n/useKioskT';
import { useKioskChildLimit } from '../hooks/useKioskChildLimit';

interface KioskMyChildrenProps {
  onNavigate: (page: string) => void;
}

export default function KioskMyChildren({ onNavigate }: KioskMyChildrenProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const locale = useKioskLocale();
  const token = useAppSelector(s => s.auth.token);
  const children = useAppSelector(s => s.children.items);
  const loading = useAppSelector(s => s.children.loadingList);
  const { canAddChild } = useKioskChildLimit();

  React.useEffect(() => {
    if (!token) return;
    void dispatch(fetchChildrenThunk()).then(res => {
      if (fetchChildrenThunk.rejected.match(res)) {
        const msg = (res.payload as string) || t('myChildren.loadError');
        if (msg !== 'Unauthorized') toastError(msg);
      }
    });
  }, [dispatch, token]);

  const calculateAge = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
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
                {t('myChildren.backDashboard')}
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

        {/* Page Header */}
        <div className="bg-white rounded-2xl shadow-2xl p-10 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[#58595B] mb-3 text-3xl">{t('myChildren.title')}</h2>
              <p className="text-[#58595B]/70 text-xl">{t('myChildren.subtitle')}</p>
            </div>
            <Button
              onClick={() => onNavigate('add-child')}
              disabled={!canAddChild}
              title={!canAddChild ? t('common.childLimitReached') : undefined}
              className="flex items-center gap-3 px-8 py-5 text-xl shadow-lg"
            >
              <Plus size={24} />
              {t('myChildren.addChild')}
            </Button>
          </div>
        </div>

        {/* Children List */}
        {loading ? (
          <div className="bg-white rounded-2xl shadow-2xl p-16">
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-14 h-14 rounded-full border-4 border-[#2F9CC5]/20 border-t-[#2F9CC5] animate-spin mb-5" />
              <p className="text-[#58595B] text-2xl">{t('myChildren.loading')}</p>
              <p className="text-[#58595B]/60 text-lg mt-1">{t('myChildren.loadingMoment')}</p>
            </div>
          </div>
        ) : children.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {children.map((child: any) => {
              const id = String(child?._id ?? child?.id ?? '');
              const firstName = String(child?.firstName ?? '');
              const lastName = String(child?.lastName ?? '');
              const dateOfBirth = String(child?.dateOfBirth ?? '');
              const gender = String(child?.gender ?? '');
              const grade = String(child?.gradeLevel ?? child?.grade ?? '');
              const school = String(child?.schoolName ?? child?.school ?? '');
              return (
              <div
                key={id}
                className="bg-white rounded-2xl border-2 border-[rgba(88,89,91,0.2)] p-10 hover:border-[#2F9CC5]/50 hover:shadow-xl transition-all"
              >
                {/* Child Header */}
                <div className="flex items-start gap-6 mb-8">
                  <div className="w-20 h-20 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={40} className="text-[#2F9CC5]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#58595B] mb-2 text-2xl">
                      {firstName} {lastName}
                    </h3>
                    <p className="text-lg text-[#58595B]/70">
                      {dateOfBirth
                        ? t('common.ageYearsOld', undefined, { age: calculateAge(dateOfBirth) })
                        : t('common.emDash')}{' '}
                      • {gender || t('common.emDash')}
                    </p>
                  </div>
                </div>

                {/* Child Details */}
                <div className="space-y-4 mb-8">
                  <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-lg p-4 flex justify-between">
                    <span className="text-lg text-[#58595B]/70">{t('myChildren.dob')}</span>
                    <span className="text-lg text-[#58595B]">
                      {dateOfBirth ? new Date(dateOfBirth).toLocaleDateString(locale) : t('common.emDash')}
                    </span>
                  </div>
                  <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-lg p-4 flex justify-between">
                    <span className="text-lg text-[#58595B]/70">{t('common.grade')}</span>
                    <span className="text-lg text-[#58595B]">{grade || t('common.emDash')}</span>
                  </div>
                  <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-lg p-4">
                    <span className="text-lg text-[#58595B]/70 block mb-1">{t('common.school')}</span>
                    <span className="text-lg text-[#58595B]">{school || t('common.notSpecified')}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <Button
                    onClick={() => {
                      dispatch(setSelectedChildId(id));
                      onNavigate('child-profile');
                    }}
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-3 py-4 text-lg border-2"
                  >
                    <Eye size={20} />
                    {t('myChildren.viewProfile')}
                  </Button>
                  <Button
                    onClick={() => {
                      dispatch(setSelectedChildId(id));
                      onNavigate('edit-child');
                    }}
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-3 py-4 text-lg border-2"
                  >
                    <Edit2 size={20} />
                    {t('common.edit')}
                  </Button>
                </div>
              </div>
            );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-2xl p-16">
            <div className="text-center">
              <User size={80} className="text-[#58595B]/30 mx-auto mb-6" />
              <h3 className="text-[#58595B] mb-4 text-2xl">{t('myChildren.emptyTitle')}</h3>
              <p className="text-[#58595B]/70 text-xl mb-8">
                {t('myChildren.emptyBody')}
              </p>
              <Button
                onClick={() => onNavigate('add-child')}
                disabled={!canAddChild}
                title={!canAddChild ? t('common.childLimitReached') : undefined}
                className="flex items-center gap-3 mx-auto px-12 py-5 text-xl shadow-lg"
              >
                <Plus size={24} />
                {t('myChildren.addChild')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
