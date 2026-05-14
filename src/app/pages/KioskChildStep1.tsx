import React, { useMemo } from 'react';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { Checkbox } from '../components/Checkbox';
import { ChildRegistrationStepper } from '../components/ChildRegistrationStepper';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { patchStep1 } from '../store/addChildSlice';
import { toastError } from '../utils/toast';
import { useKioskT } from '../i18n/useKioskT';

interface KioskChildStep1Props {
  onNavigate: (page: string) => void;
}

const HEALTHCARE_VALUES = [
  '',
  'no-coverage',
  'florida-kidcare',
  'aetna-medicaid',
  'blue-cross-blue-shield-medicaid',
  'cigna-medicaid',
  'humana-medicaid',
  'molina-healthcare-medicaid',
  'simply-healthcare-medicaid',
  'sunshine-health-ambetter-medicaid',
  'united-healthcare-medicaid',
  'wellcare-medicaid',
  'tricare',
  'hillsborough-county-healthcare',
  'other-specify',
] as const;

export default function KioskChildStep1({ onNavigate }: KioskChildStep1Props) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const formData = useAppSelector(s => s.addChild.step1);
  const submitting = useAppSelector(s => s.addChild.submitting);

  const yesNoOptions = useMemo(
    () => [
      { value: 'no', label: t('common.no') },
      { value: 'yes', label: t('common.yes') },
      { value: 'not-sure', label: t('common.notSure') },
    ],
    [t],
  );

  const healthcareOptions = useMemo(
    () =>
      HEALTHCARE_VALUES.map(value => ({
        value,
        label: value ? t(`healthcare.${value}`) : t('healthcare.select'),
      })),
    [t],
  );

  const handleChange = (field: string, value: string | boolean) => {
    dispatch(patchStep1({ [field]: value } as any));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.hasPrivateInsurance) {
      toastError(t('childStep1.errInsurance'));
      return;
    }

    if (formData.hasPrivateInsurance === 'yes') {
      onNavigate('dashboard');
      return;
    }

    if (!formData.acknowledgment) {
      toastError(t('childStep1.errAck'));
      return;
    }

    if (!formData.healthcareCoverage) {
      toastError(t('childStep1.errCoverage'));
      return;
    }

    if (formData.healthcareCoverage === 'other-specify' && !String(formData.otherHealthcareDetails || '').trim()) {
      toastError(t('childStep1.errOther'));
      return;
    }

    onNavigate('child-step2');
  };

  const isNotEligible = useMemo(() => formData.hasPrivateInsurance === 'yes', [formData.hasPrivateInsurance]);
  const buttonText = isNotEligible ? t('childStep1.backDashboard') : t('childStep1.nextStep');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        <ChildRegistrationStepper currentStep={1} />

        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <div className="mb-8">
            <h2 className="text-[#58595B] mb-2 text-2xl">{t('childStep1.title')}</h2>
          </div>

          <form onSubmit={handleNext} className="space-y-8">
            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('childStep1.privateInsuranceQ')}
              </label>
              <CustomSelect
                options={yesNoOptions}
                value={formData.hasPrivateInsurance}
                onChange={(value) => handleChange('hasPrivateInsurance', value)}
                placeholder={t('childStep1.placeholderSelect')}
              />
              <p className="text-[#58595B]/70 mt-2 text-lg">{t('childStep1.privateInsuranceHint')}</p>
            </div>

            {isNotEligible && (
              <div className="bg-[#F05A28]/10 border-2 border-[#F05A28] rounded-xl p-8">
                <p className="text-[#F05A28] text-xl mb-2">{t('childStep1.notEligibleTitle')}</p>
                <p className="text-[#58595B] text-lg">{t('childStep1.notEligibleBody')}</p>
              </div>
            )}

            {!isNotEligible && (
              <>
                <div>
                  <label className="block text-[#58595B] mb-3 text-lg">{t('childStep1.healthcareLabel')}</label>
                  <CustomSelect
                    options={healthcareOptions}
                    value={formData.healthcareCoverage}
                    onChange={(value) => handleChange('healthcareCoverage', value)}
                    placeholder={t('childStep1.placeholderHealthcare')}
                  />
                </div>

                {formData.healthcareCoverage === 'other-specify' && (
                  <div>
                    <label className="block text-[#58595B] mb-3 text-lg">{t('childStep1.otherSpecifyLabel')}</label>
                    <input
                      type="text"
                      value={formData.otherHealthcareDetails}
                      onChange={(e) => handleChange('otherHealthcareDetails', e.target.value)}
                      placeholder={t('childStep1.otherPlaceholder')}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      <Checkbox
                        checked={formData.acknowledgment}
                        onChange={(checked) => handleChange('acknowledgment', checked)}
                      />
                    </div>
                    <span className="text-[#58595B] text-lg">{t('childStep1.ack')}</span>
                  </div>
                </div>
              </>
            )}

            <div className="flex gap-5 pt-8 border-t-2 border-[rgba(88,89,91,0.2)]">
              <Button
                type="button"
                onClick={() => onNavigate('add-child')}
                variant="outline"
                className="flex-1 py-4 text-xl border-2"
              >
                {t('common.cancel')}
              </Button>
              <Button type="submit" className="flex-1 py-4 text-xl shadow-lg" disabled={submitting}>
                {buttonText}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
