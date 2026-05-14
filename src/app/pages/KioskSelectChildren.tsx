import { useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { User } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { AppointmentStepper } from '../components/AppointmentStepper';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setScheduleSelection } from '../store/scheduleSlice';
import { useKioskT } from '../i18n/useKioskT';

interface KioskSelectChildrenProps {
  onNavigate: (page: string) => void;
}

function gradeKey(v: string) {
  if (v === 'pre-k') return 'prek';
  if (v === 'k') return 'k';
  return v;
}

export default function KioskSelectChildren({ onNavigate }: KioskSelectChildrenProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const children = useAppSelector(s => s.children.items);
  const [selectedChildren, setSelectedChildren] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const childCards = useMemo(() => {
    return (children ?? []).map((c: any) => ({
      id: String(c.id ?? c._id),
      firstName: String(c.firstName ?? ''),
      lastName: String(c.lastName ?? ''),
      dateOfBirth: String(c.dateOfBirth ?? ''),
      grade: String(c.gradeLevel ?? c.grade ?? ''),
    }));
  }, [children]);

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

  const handleChildToggle = (childId: string) => {
    setSelectedChildren((prev) => {
      if (prev.includes(childId)) {
        return prev.filter((id) => id !== childId);
      } else {
        return [...prev, childId];
      }
    });
    setSelectAll(false);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedChildren([]);
      setSelectAll(false);
    } else {
      setSelectedChildren(childCards.map((child) => child.id));
      setSelectAll(true);
    }
  };

  const handleNext = () => {
    if (selectedChildren.length > 0) {
      dispatch(
        setScheduleSelection({
          scheduleMode: selectAll ? 'all' : 'single',
          selectedChildIds: selectedChildren,
        }),
      );
      onNavigate('schedule');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <img src={logoImage} alt={t('logo.alt')} className="h-16 w-auto" />
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <AppointmentStepper currentStep={1} />

          <div className="mb-8">
            <h2 className="text-[#58595B] mb-3 text-3xl">{t('selectChildren.stepTitle')}</h2>
            <div className="flex items-center gap-3">
              <User size={24} className="text-[#58595B]/70" />
              <p className="text-[#58595B]/70 text-xl">
                {t('selectChildren.intro')} <span className="text-[#F05A28]">*</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-10">
            {childCards.map((child) => (
              <button
                key={child.id}
                onClick={() => handleChildToggle(child.id)}
                className={`p-8 rounded-xl border-2 transition-all text-left ${
                  selectedChildren.includes(child.id)
                    ? 'border-[#2F9CC5] bg-[#2F9CC5]/5 shadow-lg'
                    : 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50 hover:shadow-md'
                }`}
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={32} className="text-[#2F9CC5]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#58595B] text-xl mb-2">
                      {child.firstName} {child.lastName}
                    </h3>
                    <p className="text-lg text-[#58595B]/70">
                      {t('selectChildren.ageYears', undefined, { years: String(calculateAge(child.dateOfBirth)) })} •{' '}
                      {child.grade ? t(`grade.${gradeKey(child.grade)}`) : '—'}
                    </p>
                  </div>
                  {selectedChildren.includes(child.id) && (
                    <div className="w-10 h-10 bg-[#2F9CC5] rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl">✓</span>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="mb-10">
            <h3 className="text-[#58595B] mb-4 text-2xl">{t('selectChildren.scheduleAllTitle')}</h3>
            <button
              onClick={handleSelectAll}
              className={`w-full p-8 rounded-xl border-2 transition-all text-left ${
                selectAll
                  ? 'border-[#2F9CC5] bg-[#2F9CC5]/5 shadow-lg'
                  : 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50 hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-5">
                <div className="flex-1">
                  <p className="text-[#58595B] text-xl mb-2">{t('selectChildren.scheduleAllCardTitle')}</p>
                  <p className="text-lg text-[#58595B]/70">{t('selectChildren.scheduleAllBody')}</p>
                </div>
                {selectAll && (
                  <div className="w-10 h-10 bg-[#2F9CC5] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-2xl">✓</span>
                  </div>
                )}
              </div>
            </button>
          </div>

          <div className="flex gap-5 pt-8 border-t-2 border-[rgba(88,89,91,0.2)]">
            <Button onClick={() => onNavigate('dashboard')} variant="outline" className="flex-1 py-4 text-xl border-2">
              {t('common.cancel')}
            </Button>
            <Button
              onClick={handleNext}
              disabled={selectedChildren.length === 0}
              className="flex-1 py-4 text-xl shadow-lg"
            >
              {t('common.next')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
