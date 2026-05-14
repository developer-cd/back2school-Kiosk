import React, { useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { Checkbox } from '../components/Checkbox';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { RegistrationStepper } from '../components/RegistrationStepper';
import { parentSignupStep2Schema } from '../validation/parentSignup';
import { useAppDispatch } from '../store/hooks';
import { patchData, setAcknowledgments } from '../store/parentSignupSlice';
import { parentSignupEmailCheckThunk } from '../store/parentSignupThunks';
import { toastError } from '../utils/toast';
import { useKioskT } from '../i18n/useKioskT';

interface KioskParentRegistrationProps {
  onNavigate: (page: string) => void;
}

// Match back2school-frontend US_STATES (LoginPage.tsx)
const stateOptions = [
  { value: 'AL', label: 'Alabama' },
  { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' },
  { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' },
  { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' },
  { value: 'DE', label: 'Delaware' },
  { value: 'DC', label: 'District of Columbia' },
  { value: 'FL', label: 'Florida' },
  { value: 'GA', label: 'Georgia' },
  { value: 'HI', label: 'Hawaii' },
  { value: 'ID', label: 'Idaho' },
  { value: 'IL', label: 'Illinois' },
  { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' },
  { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' },
  { value: 'LA', label: 'Louisiana' },
  { value: 'ME', label: 'Maine' },
  { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' },
  { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' },
  { value: 'MS', label: 'Mississippi' },
  { value: 'MO', label: 'Missouri' },
  { value: 'MT', label: 'Montana' },
  { value: 'NE', label: 'Nebraska' },
  { value: 'NV', label: 'Nevada' },
  { value: 'NH', label: 'New Hampshire' },
  { value: 'NJ', label: 'New Jersey' },
  { value: 'NM', label: 'New Mexico' },
  { value: 'NY', label: 'New York' },
  { value: 'NC', label: 'North Carolina' },
  { value: 'ND', label: 'North Dakota' },
  { value: 'OH', label: 'Ohio' },
  { value: 'OK', label: 'Oklahoma' },
  { value: 'OR', label: 'Oregon' },
  { value: 'PA', label: 'Pennsylvania' },
  { value: 'RI', label: 'Rhode Island' },
  { value: 'SC', label: 'South Carolina' },
  { value: 'SD', label: 'South Dakota' },
  { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' },
  { value: 'UT', label: 'Utah' },
  { value: 'VT', label: 'Vermont' },
  { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' },
  { value: 'WV', label: 'West Virginia' },
  { value: 'WI', label: 'Wisconsin' },
  { value: 'WY', label: 'Wyoming' },
];

export default function KioskParentRegistration({ onNavigate }: KioskParentRegistrationProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();

  const phoneTypeOptions = useMemo(
    () => [
      { value: 'mobile', label: t('phoneType.mobile') },
      { value: 'home', label: t('phoneType.home') },
      { value: 'work', label: t('phoneType.work') },
    ],
    [t],
  );

  const languageOptions = useMemo(
    () => [
      { value: 'en', label: t('prefLang.en') },
      { value: 'es', label: t('prefLang.es') },
    ],
    [t],
  );

  const translationLanguageOptions = useMemo(
    () => [
      { value: 'none', label: t('transLang.none') },
      { value: 'Arabic', label: t('transLang.arabic') },
      { value: 'Chinese', label: t('transLang.chinese') },
      { value: 'Haitian Creole', label: t('transLang.haitian') },
      { value: 'Italian', label: t('transLang.italian') },
      { value: 'Korean', label: t('transLang.korean') },
      { value: 'Mandarin', label: t('transLang.mandarin') },
      { value: 'Russian', label: t('transLang.russian') },
      { value: 'Spanish', label: t('transLang.spanish') },
      { value: 'Ukrainian', label: t('transLang.ukrainian') },
      { value: 'Urdu', label: t('transLang.urdu') },
      { value: 'ASL', label: t('transLang.asl') },
    ],
    [t],
  );
  const [showAdditionalGuardian, setShowAdditionalGuardian] = useState<boolean | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    primaryPhone: '',
    phoneType: '',
    numberOfChildren: '',
    password: '',
    confirmPassword: '',
    streetAddress: '',
    unitApartment: '',
    city: '',
    state: 'FL',
    zipCode: '',
    preferredLanguage: '',
    translationLanguage: '',
    acknowledgment1: false,
    acknowledgment2: false,
    acknowledgment3: false,
    guardianFirstName: '',
    guardianLastName: '',
    guardianRelationship: '',
    guardianEmail: '',
    guardianPhone: '',
    guardianPhoneType: 'mobile',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [ackError, setAckError] = useState<string | null>(null);
  const [checkingEmail, setCheckingEmail] = useState(false);

  const hasAdditionalGuardian: 'yes' | 'no' = useMemo(() => {
    if (showAdditionalGuardian === true) return 'yes';
    if (showAdditionalGuardian === false) return 'no';
    return 'no';
  }, [showAdditionalGuardian]);

  const handleChange = (field: string, value: string | boolean) => {
    setFieldErrors(prev => {
      if (!prev[field]) return prev;
      const { [field]: _, ...rest } = prev;
      return rest;
    });
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAckError(null);

    const parsed = parentSignupStep2Schema.safeParse({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.primaryPhone,
      phoneType: formData.phoneType,
      plannedChildCount: Number(formData.numberOfChildren || '0'),
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      street: formData.streetAddress,
      unit: formData.unitApartment || undefined,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      preferredLanguage: formData.preferredLanguage,
      translationLanguage: formData.translationLanguage,
      hasAdditionalGuardian,
      guardian2FirstName: formData.guardianFirstName || undefined,
      guardian2LastName: formData.guardianLastName || undefined,
      guardian2Relationship: formData.guardianRelationship || undefined,
      guardian2Email: formData.guardianEmail || undefined,
      guardian2Phone: formData.guardianPhone || undefined,
      guardian2PhoneType: formData.guardianPhoneType || undefined,
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path?.[0] ?? '');
        if (k && !next[k]) next[k] = issue.message;
      }
      setFieldErrors(next);
      return;
    }

    // Web parity: check if email already exists before sending OTP.
    setCheckingEmail(true);
    const emailRes = await dispatch(parentSignupEmailCheckThunk({ email: parsed.data.email }));
    setCheckingEmail(false);
    if (parentSignupEmailCheckThunk.rejected.match(emailRes)) {
      const msg =
        (emailRes.payload as string) || t('parentSignup.errEmailCheck');
      toastError(msg);
      setFieldErrors(prev => ({
        ...prev,
        email: msg,
      }));
      return;
    }
    if (emailRes.payload.exists) {
      toastError(t('parentSignup.errEmailExists'));
      setFieldErrors(prev => ({
        ...prev,
        email: t('parentSignup.errEmailExists'),
      }));
      return;
    }

    if (!formData.acknowledgment1 || !formData.acknowledgment2 || !formData.acknowledgment3) {
      setAckError(t('parentSignup.errAck'));
      return;
    }

    const v = parsed.data;
    dispatch(
      patchData({
        firstName: v.firstName,
        lastName: v.lastName,
        email: v.email,
        phone: v.phone,
        phoneType: v.phoneType,
        plannedChildCount: String(v.plannedChildCount),
        password: v.password,
        confirmPassword: v.confirmPassword,
        street: v.street,
        unit: v.unit ?? '',
        city: v.city,
        state: v.state,
        zipCode: v.zipCode,
        preferredLanguage: v.preferredLanguage,
        translationLanguage: v.translationLanguage,
        hasAdditionalGuardian: v.hasAdditionalGuardian,
        guardian2FirstName: v.guardian2FirstName ?? '',
        guardian2LastName: v.guardian2LastName ?? '',
        guardian2Relationship: v.guardian2Relationship ?? '',
        guardian2Email: v.guardian2Email ?? '',
        guardian2Phone: v.guardian2Phone ?? '',
        guardian2PhoneType: v.guardian2PhoneType ?? 'mobile',
      }),
    );
    dispatch(
      setAcknowledgments({
        fee: Boolean(formData.acknowledgment1),
        noCost: Boolean(formData.acknowledgment2),
        duplication: Boolean(formData.acknowledgment3),
      }),
    );

    onNavigate('send-code');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        {/* Main Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-10">
          {/* Logo and Title */}
          <div className="text-center mb-10">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto mx-auto mb-6" />
            <h1 className="text-[#58595B] mb-2 text-3xl">{t('scheduler.title')}</h1>
          </div>

          {/* Progress Stepper */}
          <RegistrationStepper currentStep={2} />

          <h2 className="text-[#58595B] mb-8 text-2xl">{t('parentSignup.pageTitle')}</h2>

          <form onSubmit={handleSubmit} className="space-y-10 max-h-[55vh] overflow-y-auto pr-4 scrollbar-hide">
            {/* SECTION 2.1: Parent / Guardian Details */}
            <div>
              <h3 className="text-[#58595B] mb-6 text-xl">{t('parentSignup.section21')}</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('parentSignup.firstName')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleChange('firstName', e.target.value)}
                      placeholder={t('parentSignup.placeholderFirst')}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                    />
                    {fieldErrors.firstName ? (
                      <p className="text-[#F05A28] mt-2">{fieldErrors.firstName}</p>
                    ) : null}
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('parentSignup.lastName')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleChange('lastName', e.target.value)}
                      placeholder={t('parentSignup.placeholderLast')}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                    />
                    {fieldErrors.lastName ? (
                      <p className="text-[#F05A28] mt-2">{fieldErrors.lastName}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label className="block text-[#58595B] mb-2 text-lg">
                    {t('parentSignup.email')} <span className="text-[#F05A28]">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder={t('parentSignup.placeholderEmail')}
                    className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    required
                  />
                  {fieldErrors.email ? (
                    <p className="text-[#F05A28] mt-2">{fieldErrors.email}</p>
                  ) : null}
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('parentSignup.primaryPhone')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.primaryPhone}
                      onChange={(e) => handleChange('primaryPhone', e.target.value)}
                      placeholder="(123) 456-7890"
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                    />
                    {fieldErrors.phone ? (
                      <p className="text-[#F05A28] mt-2">{fieldErrors.phone}</p>
                    ) : null}
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('parentSignup.phoneType')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <CustomSelect
                      options={phoneTypeOptions}
                      value={formData.phoneType}
                      onChange={(value) => handleChange('phoneType', value)}
                      placeholder={t('parentSignup.placeholderPhoneType')}
                    />
                    {fieldErrors.phoneType ? (
                      <p className="text-[#F05A28] mt-2">{fieldErrors.phoneType}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label className="block text-[#58595B] mb-2 text-lg">
                    {t('parentSignup.numChildren')} <span className="text-[#F05A28]">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.numberOfChildren}
                    onChange={(e) => handleChange('numberOfChildren', e.target.value)}
                    placeholder={t('parentSignup.placeholderNum')}
                    min="1"
                    className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    required
                  />
                  {fieldErrors.plannedChildCount ? (
                    <p className="text-[#F05A28] mt-2">{fieldErrors.plannedChildCount}</p>
                  ) : null}
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('parentSignup.password')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      placeholder={t('parentSignup.placeholderPassword')}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                      minLength={6}
                    />
                    <p className="text-[#58595B]/70 mt-2">{t('parentSignup.passwordHint')}</p>
                  {fieldErrors.password ? (
                    <p className="text-[#F05A28] mt-2">{fieldErrors.password}</p>
                  ) : null}
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('parentSignup.confirmPassword')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      placeholder={t('parentSignup.placeholderConfirmPw')}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                    />
                  {fieldErrors.confirmPassword ? (
                    <p className="text-[#F05A28] mt-2">{fieldErrors.confirmPassword}</p>
                  ) : null}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2.2: Address Information */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6 text-xl">{t('parentSignup.section22')}</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-[#58595B] mb-2 text-lg">
                    {t('parentSignup.street')} <span className="text-[#F05A28]">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.streetAddress}
                    onChange={(e) => handleChange('streetAddress', e.target.value)}
                    placeholder={t('parentSignup.placeholderStreet')}
                    className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    required
                  />
                  {fieldErrors.street ? <p className="text-[#F05A28] mt-2">{fieldErrors.street}</p> : null}
                </div>

                <div>
                  <label className="block text-[#58595B] mb-2 text-lg">
                    {t('parentSignup.unit')}
                  </label>
                  <input
                    type="text"
                    value={formData.unitApartment}
                    onChange={(e) => handleChange('unitApartment', e.target.value)}
                    placeholder={t('parentSignup.placeholderUnit')}
                    className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  />
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('parentSignup.city')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      placeholder={t('parentSignup.placeholderCity')}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                    />
                    {fieldErrors.city ? <p className="text-[#F05A28] mt-2">{fieldErrors.city}</p> : null}
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">{t('parentSignup.state')}</label>
                    <CustomSelect
                      options={stateOptions}
                      value={formData.state}
                      onChange={(value) => handleChange('state', value)}
                      placeholder={t('parentSignup.placeholderState')}
                    />
                    {fieldErrors.state ? <p className="text-[#F05A28] mt-2">{fieldErrors.state}</p> : null}
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('parentSignup.zip')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => handleChange('zipCode', e.target.value)}
                      placeholder={t('parentSignup.placeholderZip')}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                    />
                    {fieldErrors.zipCode ? <p className="text-[#F05A28] mt-2">{fieldErrors.zipCode}</p> : null}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2.3: Language Preferences */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6 text-xl">{t('parentSignup.section23')}</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#58595B] mb-2 text-lg">
                    {t('parentSignup.prefLang')} <span className="text-[#F05A28]">*</span>
                  </label>
                  <CustomSelect
                    options={languageOptions}
                    value={formData.preferredLanguage}
                    onChange={(value) => handleChange('preferredLanguage', value)}
                    placeholder={t('parentSignup.placeholderPrefLang')}
                  />
                  {fieldErrors.preferredLanguage ? (
                    <p className="text-[#F05A28] mt-2">{fieldErrors.preferredLanguage}</p>
                  ) : null}
                </div>
                <div>
                  <label className="block text-[#58595B] mb-2 text-lg">{t('parentSignup.transLang')}</label>
                  <CustomSelect
                    options={translationLanguageOptions}
                    value={formData.translationLanguage}
                    onChange={(value) => handleChange('translationLanguage', value)}
                    placeholder={t('parentSignup.placeholderTransLang')}
                  />
                  {fieldErrors.translationLanguage ? (
                    <p className="text-[#F05A28] mt-2">{fieldErrors.translationLanguage}</p>
                  ) : null}
                </div>
              </div>
            </div>

            {/* SECTION 2.4: Additional Parent / Guardian */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6 text-xl">{t('parentSignup.section24')}</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[#58595B] mb-4 text-lg">
                    {t('parentSignup.guardianPrompt')}
                  </p>
                  <div className="flex gap-4">
                    <Button
                      type="button"
                      onClick={() => setShowAdditionalGuardian(true)}
                      variant={showAdditionalGuardian === true ? 'default' : 'outline'}
                      className="px-12 py-3 text-lg"
                    >
                      {t('common.yes')}
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setShowAdditionalGuardian(false)}
                      variant={showAdditionalGuardian === false ? 'default' : 'outline'}
                      className="px-12 py-3 text-lg"
                    >
                      {t('common.no')}
                    </Button>
                  </div>
                </div>
                {showAdditionalGuardian && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[#58595B] mb-2 text-lg">
                          {t('parentSignup.firstName')} <span className="text-[#F05A28]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.guardianFirstName}
                          onChange={(e) => handleChange('guardianFirstName', e.target.value)}
                          placeholder={t('parentSignup.placeholderFirst')}
                          className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[#58595B] mb-2 text-lg">
                          {t('parentSignup.lastName')} <span className="text-[#F05A28]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.guardianLastName}
                          onChange={(e) => handleChange('guardianLastName', e.target.value)}
                          placeholder={t('parentSignup.placeholderLast')}
                          className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#58595B] mb-2 text-lg">
                        {t('parentSignup.email')} <span className="text-[#F05A28]">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.guardianEmail}
                        onChange={(e) => handleChange('guardianEmail', e.target.value)}
                        placeholder={t('parentSignup.placeholderEmail')}
                        className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[#58595B] mb-2 text-lg">
                          {t('parentSignup.primaryPhone')} <span className="text-[#F05A28]">*</span>
                        </label>
                        <input
                          type="tel"
                          value={formData.guardianPhone}
                          onChange={(e) => handleChange('guardianPhone', e.target.value)}
                          placeholder="(123) 456-7890"
                          className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[#58595B] mb-2 text-lg">
                          {t('parentSignup.phoneType')} <span className="text-[#F05A28]">*</span>
                        </label>
                        <CustomSelect
                          options={phoneTypeOptions}
                          value={formData.guardianPhoneType}
                          onChange={(value) => handleChange('guardianPhoneType', value)}
                          placeholder={t('parentSignup.placeholderPhoneType')}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#58595B] mb-2 text-lg">
                        {t('parentSignup.guardianRelationship')} <span className="text-[#F05A28]">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.guardianRelationship}
                        onChange={(e) => handleChange('guardianRelationship', e.target.value)}
                        placeholder={t('parentSignup.placeholderRelationship')}
                        className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                        required
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SECTION 2.5: Required Acknowledgments */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6 text-xl">{t('parentSignup.section25')}</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <Checkbox
                      checked={formData.acknowledgment1}
                      onChange={(checked) => handleChange('acknowledgment1', checked)}
                    />
                  </div>
                  <span className="text-[#58595B] text-lg">
                    {t('parentSignup.ack1')}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <Checkbox
                      checked={formData.acknowledgment2}
                      onChange={(checked) => handleChange('acknowledgment2', checked)}
                    />
                  </div>
                  <span className="text-[#58595B] text-lg">
                    {t('parentSignup.ack2')}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <Checkbox
                      checked={formData.acknowledgment3}
                      onChange={(checked) => handleChange('acknowledgment3', checked)}
                    />
                  </div>
                  <span className="text-[#58595B] text-lg">
                    {t('parentSignup.ack3')}
                  </span>
                </div>
              </div>
            </div>
          </form>

          {/* Actions */}
          <div className="flex gap-5 pt-8 mt-8 border-t border-[rgba(88,89,91,0.2)]">
            <Button
              type="button"
              onClick={() => onNavigate('pre-registration')}
              variant="outline"
              className="flex-1 py-4 text-xl border-2"
            >
              {t('common.back')}
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 py-4 text-xl shadow-lg"
              disabled={
                checkingEmail ||
                !formData.acknowledgment1 ||
                !formData.acknowledgment2 ||
                !formData.acknowledgment3
              }
            >
              {checkingEmail ? t('common.checking') : t('parentSignup.nextVerify')}
            </Button>
          </div>
          {ackError ? <p className="text-[#F05A28] mt-4">{ackError}</p> : null}
        </div>
      </div>
    </div>
  );
}
