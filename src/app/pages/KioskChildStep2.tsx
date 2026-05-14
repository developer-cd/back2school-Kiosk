import React, { useMemo } from 'react';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { ChildRegistrationStepper } from '../components/ChildRegistrationStepper';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { patchStep2 } from '../store/addChildSlice';
import { assignServiceThunk } from '../store/addChildThunks';
import { toastError } from '../utils/toast';
import { useKioskT } from '../i18n/useKioskT';
import { useKioskChildLimit } from '../hooks/useKioskChildLimit';

interface KioskChildStep2Props {
  onNavigate: (page: string) => void;
}

export default function KioskChildStep2({ onNavigate }: KioskChildStep2Props) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const { canAddChild } = useKioskChildLimit();
  const step1 = useAppSelector(s => s.addChild.step1);
  const formData = useAppSelector(s => s.addChild.step2);
  const submitting = useAppSelector(s => s.addChild.submitting);

  const yesNoOptions = useMemo(
    () => [
      { value: '', label: t('childStep1.placeholderSelect') },
      { value: 'yes', label: t('common.yes') },
      { value: 'no', label: t('common.no') },
    ],
    [t],
  );

  const handleChange = (field: string, value: string) => {
    dispatch(patchStep2({ [field]: value } as any));
  };

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!step1.hasPrivateInsurance) {
      toastError(t('childStep2.errStep1'));
      onNavigate('child-step1');
      return;
    }

    if (!formData.schoolEnrollment) {
      toastError(t('childStep2.errAnswer'));
      return;
    }

    const res = await dispatch(
      assignServiceThunk({
        qualifyingAnswers: {
          newToHCSchool: formData.schoolEnrollment,
        },
      }),
    );

    if (assignServiceThunk.rejected.match(res)) {
      toastError((res.payload as string) || t('childStep2.errServices'));
      return;
    }

    if (res.payload.hasService === false) {
      return;
    }

    onNavigate('child-step3');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        <ChildRegistrationStepper currentStep={2} />

        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <div className="mb-8">
            <h2 className="text-[#58595B] mb-2 text-2xl">{t('childStep2.title')}</h2>
            <p className="text-[#58595B]/70 text-lg">{t('childStep2.subtitle')}</p>
          </div>

          <form onSubmit={handleNext} className="space-y-8">
            <div>
              <label className="block text-[#58595B] mb-3 text-lg">{t('childStep2.enrollmentQ')}</label>
              <CustomSelect
                options={yesNoOptions}
                value={formData.schoolEnrollment}
                onChange={value => handleChange('schoolEnrollment', value)}
                placeholder={t('childStep1.placeholderSelect')}
              />
              <p className="text-[#58595B]/70 mt-2 text-lg">{t('childStep2.enrollmentHint')}</p>
            </div>

            {formData.noServiceRequired ? (
              <div className="bg-[#2F9CC5]/10 border-2 border-[#2F9CC5]/30 rounded-xl p-6">
                <p className="text-[#58595B] text-lg font-medium">
                  {formData.noServiceMessage || t('childStep2.noServiceDefault')}
                </p>
              </div>
            ) : null}

            <div className="flex gap-5 pt-8 border-t-2 border-[rgba(88,89,91,0.2)]">
              {formData.noServiceRequired ? (
                <>
                  <Button
                    type="button"
                    onClick={() => onNavigate('add-child')}
                    disabled={!canAddChild}
                    title={!canAddChild ? t('common.childLimitReached') : undefined}
                    variant="outline"
                    className="flex-1 py-4 text-xl border-2"
                  >
                    {t('childStep2.addChild')}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    className="flex-1 py-4 text-xl shadow-lg"
                  >
                    {t('childStep2.finishRegistration')}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    type="button"
                    onClick={() => onNavigate('child-step1')}
                    variant="outline"
                    className="flex-1 py-4 text-xl border-2"
                  >
                    {t('common.back')}
                  </Button>
                  <Button type="submit" className="flex-1 py-4 text-xl shadow-lg" disabled={submitting}>
                    {t('childStep2.nextStep')}
                  </Button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
