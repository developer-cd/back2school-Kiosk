import React, { useMemo } from 'react';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { ChildRegistrationStepper } from '../components/ChildRegistrationStepper';
import { Upload } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { patchStep3, resetAddChild } from '../store/addChildSlice';
import {
  checkDuplicateChildThunk,
  createChildThunk,
  uploadChildFileThunk,
} from '../store/addChildThunks';
import { toastError, toastSuccess } from '../utils/toast';
import {
  buildChildRegistrationPayload,
  getKioskChildDobMaxIso,
  getKioskChildDobMinIso,
  validateKioskChildDobAgeRange,
} from '../utils/childRegistration';
import { useKioskT } from '../i18n/useKioskT';

interface KioskChildStep3Props {
  onNavigate: (page: string) => void;
}

const REL_VALUES = ['', 'mother', 'father', 'guardian', 'other'] as const;
const GENDER_VALUES = ['', 'male', 'female', 'other'] as const;
const RACE_VALUES = ['', 'white', 'black', 'asian', 'native', 'pacific', 'other'] as const;
const ETHNICITY_VALUES = ['', 'hispanic', 'non-hispanic'] as const;
const SCHOOL_TYPE_VALUES = ['', 'public', 'charter', 'private', 'virtual', 'other'] as const;
const GRADE_VALUES = ['', 'pre-k', 'k', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] as const;

function gradeKey(v: string) {
  if (v === 'pre-k') return 'prek';
  if (v === 'k') return 'k';
  return v;
}

export default function KioskChildStep3({ onNavigate }: KioskChildStep3Props) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const user = useAppSelector(s => s.auth.user);
  const step1 = useAppSelector(s => s.addChild.step1);
  const step2 = useAppSelector(s => s.addChild.step2);
  const formData = useAppSelector(s => s.addChild.step3);
  const uploadingFile = useAppSelector(s => s.addChild.uploadingFile);
  const submitting = useAppSelector(s => s.addChild.submitting);

  const relationshipOptions = useMemo(
    () =>
      REL_VALUES.map(value => ({
        value,
        label: value ? t(`relationship.${value}`) : t('childStep1.placeholderSelect'),
      })),
    [t],
  );

  const genderOptions = useMemo(
    () =>
      GENDER_VALUES.map(value => ({
        value,
        label: value ? t(`gender.${value}`) : t('childStep1.placeholderSelect'),
      })),
    [t],
  );

  const raceOptions = useMemo(
    () =>
      RACE_VALUES.map(value => ({
        value,
        label: value ? t(`race.${value}`) : t('childStep1.placeholderSelect'),
      })),
    [t],
  );

  const ethnicityOptions = useMemo(
    () =>
      ETHNICITY_VALUES.map(value => ({
        value,
        label: value ? t(`ethnicity.${value === 'hispanic' ? 'hispanic' : 'nonHispanic'}`) : t('childStep1.placeholderSelect'),
      })),
    [t],
  );

  const schoolTypeOptions = useMemo(
    () =>
      SCHOOL_TYPE_VALUES.map(value => ({
        value,
        label: value ? t(`schoolType.${value}`) : t('childStep1.placeholderSelect'),
      })),
    [t],
  );

  const gradeOptions = useMemo(
    () =>
      GRADE_VALUES.map(value => ({
        value,
        label: value ? t(`grade.${gradeKey(value)}`) : t('childStep1.placeholderSelect'),
      })),
    [t],
  );

  const dobMin = useMemo(() => getKioskChildDobMinIso(), []);
  const dobMax = useMemo(() => getKioskChildDobMaxIso(), []);

  const dobAgeIssue = useMemo(() => {
    if (!formData.dateOfBirth) return null;
    const r = validateKioskChildDobAgeRange(formData.dateOfBirth);
    return r.ok ? null : r.reason;
  }, [formData.dateOfBirth]);

  const yesNoOptions = useMemo(
    () => [
      { value: '', label: t('childStep1.placeholderSelect') },
      { value: 'no', label: t('common.no') },
      { value: 'yes', label: t('common.yes') },
    ],
    [t],
  );

  const handleChange = (field: string, value: string) => {
    dispatch(patchStep3({ [field]: value } as any));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void dispatch(uploadChildFileThunk({ file, folderName: 'childRegister' }))
      .unwrap()
      .then(() => toastSuccess(t('childStep3.toastUploadOk')))
      .catch((msg: any) => toastError(String(msg || t('childStep3.toastUploadFail'))));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id && !(user as any)?._id) {
      toastError(t('childStep3.errLogin'));
      return;
    }
    const parentId = String(user?.id ?? (user as any)?._id ?? '');
    if (!step1.hasPrivateInsurance) {
      toastError(t('childStep3.errStep1'));
      onNavigate('child-step1');
      return;
    }
    if (!step2.schoolEnrollment) {
      toastError(t('childStep3.errStep2'));
      onNavigate('child-step2');
      return;
    }

    const req = (v: string) => Boolean(String(v || '').trim());
    if (
      !req(formData.relationship) ||
      !req(formData.firstName) ||
      !req(formData.lastName) ||
      !req(formData.dateOfBirth) ||
      !req(formData.gender) ||
      !req(formData.race) ||
      !req(formData.ethnicity) ||
      !req(formData.zipCode) ||
      !req(formData.schoolType) ||
      !req(formData.grade) ||
      !req(formData.hasAllergies) ||
      (formData.hasAllergies === 'yes' && !req(formData.allergyDetails))
    ) {
      toastError(t('childStep3.errFields'));
      return;
    }

    const ageRange = validateKioskChildDobAgeRange(formData.dateOfBirth);
    if (!ageRange.ok) {
      toastError(t(`childStep3.dobAge_${ageRange.reason}`));
      return;
    }

    const dup = await dispatch(
      checkDuplicateChildThunk({
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: formData.dateOfBirth,
      }),
    );
    if (checkDuplicateChildThunk.rejected.match(dup)) {
      toastError((dup.payload as string) || t('childStep3.errDupCheck'));
      return;
    }
    if (dup.payload.exists) {
      toastError(t('childStep3.errDup'));
      return;
    }

    const hasPrivateInsurance = String(step1.hasPrivateInsurance || '');
    const healthcareCoverage = String(step1.healthcareCoverage || '');
    const insuranceAcknowledged = Boolean(step1.acknowledgment);

    const insuranceType =
      hasPrivateInsurance === 'yes'
        ? 'private_blocked'
        : hasPrivateInsurance === 'not-sure'
          ? 'not_sure'
          : healthcareCoverage === 'no-coverage'
            ? 'uninsured'
            : 'medicaid';

    const healthcareProvider =
      healthcareCoverage === 'other-specify'
        ? String(step1.otherHealthcareDetails || '')
        : healthcareCoverage;

    const payload = buildChildRegistrationPayload({
      parentId,
      relationshipToChild: formData.relationship,
      firstName: formData.firstName,
      lastName: formData.lastName,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      race: formData.race,
      ethnicity: formData.ethnicity,
      schoolType: formData.schoolType || 'public',
      schoolName: formData.schoolName,
      gradeLevel: formData.grade,
      zipCode: formData.zipCode,
      hasAllergies: (formData.hasAllergies || 'no') as any,
      allergyDetails: formData.allergyDetails,
      insuranceType,
      healthcareProvider,
      insuranceAcknowledged,
      qualifying: {
        newToHCSchool: step2.schoolEnrollment,
        vaccinesUpToDate: 'not-sure',
        dh680Updated: 'not-sure',
      },
      assignedServiceTypeOverride: step2.assignedServiceType,
      fileUploadUrl: formData.uploadedFileUrl || undefined,
      immunizationRecordUploaded: Boolean(formData.uploadedFileUrl),
    });

    const created = await dispatch(createChildThunk({ payload }));
    if (createChildThunk.rejected.match(created)) {
      toastError((created.payload as string) || t('childStep3.errCreate'));
      return;
    }

    toastSuccess(t('childStep3.toastSuccess'));
    dispatch(resetAddChild());
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        <ChildRegistrationStepper currentStep={3} />

        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <div className="mb-8">
            <h2 className="text-[#58595B] mb-2 text-2xl">{t('childStep3.title')}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 max-h-[55vh] overflow-y-auto pr-4 scrollbar-hide">
            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('childStep3.relationship')} <span className="text-[#F05A28]">*</span>
              </label>
              <CustomSelect
                options={relationshipOptions}
                value={formData.relationship}
                onChange={(value) => handleChange('relationship', value)}
                placeholder={t('childStep3.placeholderRelationship')}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.firstName')} <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  placeholder={t('childStep3.placeholderFirst')}
                  className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                  required
                />
              </div>
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.lastName')} <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  placeholder={t('childStep3.placeholderLast')}
                  className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.dob')} <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  min={dobMin}
                  max={dobMax}
                  onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                  className={`w-full px-5 py-4 text-lg border-2 rounded-lg bg-white text-[#58595B] focus:outline-none focus:ring-4 transition-all shadow-md ${
                    dobAgeIssue
                      ? 'border-[#F05A28] focus:border-[#F05A28] focus:ring-[#F05A28]/20'
                      : 'border-[rgba(88,89,91,0.2)] focus:border-[#2F9CC5] focus:ring-[#2F9CC5]/20'
                  }`}
                  required
                />
                {dobAgeIssue ? (
                  <p className="mt-2 text-[#F05A28] text-base">{t(`childStep3.dobAge_${dobAgeIssue}`)}</p>
                ) : null}
              </div>
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.gender')} <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={genderOptions}
                  value={formData.gender}
                  onChange={(value) => handleChange('gender', value)}
                  placeholder={t('childStep3.placeholderGender')}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.race')} <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={raceOptions}
                  value={formData.race}
                  onChange={(value) => handleChange('race', value)}
                  placeholder={t('childStep3.placeholderRace')}
                />
              </div>
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.ethnicity')} <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={ethnicityOptions}
                  value={formData.ethnicity}
                  onChange={(value) => handleChange('ethnicity', value)}
                  placeholder={t('childStep3.placeholderEthnicity')}
                />
              </div>
            </div>

            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('childStep3.zip')} <span className="text-[#F05A28]">*</span>
              </label>
              <input
                type="text"
                value={formData.zipCode}
                onChange={(e) => handleChange('zipCode', e.target.value)}
                placeholder={t('childStep3.placeholderZip')}
                maxLength={5}
                className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.schoolType')} <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={schoolTypeOptions}
                  value={formData.schoolType}
                  onChange={(value) => handleChange('schoolType', value)}
                  placeholder={t('childStep1.placeholderSelect')}
                />
              </div>
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.schoolName')}{' '}
                  <span className="text-[#58595B]/70">{t('childStep3.schoolNameOptional')}</span>
                </label>
                <input
                  type="text"
                  value={formData.schoolName}
                  onChange={(e) => handleChange('schoolName', e.target.value)}
                  placeholder={t('childStep3.placeholderSchool')}
                  className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('childStep3.grade')} <span className="text-[#F05A28]">*</span>
              </label>
              <CustomSelect
                options={gradeOptions}
                value={formData.grade}
                onChange={(value) => handleChange('grade', value)}
                placeholder={t('childStep3.placeholderGrade')}
              />
            </div>

            <div>
              <label className="block text-[#58595B] mb-3 text-lg">
                {t('childStep3.allergies')} <span className="text-[#F05A28]">*</span>
              </label>
              <CustomSelect
                options={yesNoOptions}
                value={formData.hasAllergies}
                onChange={(value) => handleChange('hasAllergies', value)}
                placeholder={t('childStep3.placeholderAllergies')}
              />
            </div>

            {formData.hasAllergies === 'yes' && (
              <div>
                <label className="block text-[#58595B] mb-3 text-lg">
                  {t('childStep3.allergyDetails')} <span className="text-[#F05A28]">*</span>
                </label>
                <textarea
                  value={formData.allergyDetails}
                  onChange={(e) => handleChange('allergyDetails', e.target.value)}
                  placeholder={t('childStep3.placeholderAllergyDetails')}
                  rows={4}
                  className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-[#58595B] mb-3 text-lg">{t('childStep3.uploadLabel')}</label>
              <div className="border-2 border-dashed border-[rgba(88,89,91,0.3)] rounded-lg p-8 bg-[#F5F5F5] hover:border-[#2F9CC5] transition-all cursor-pointer">
                <input
                  type="file"
                  onChange={handleFileUpload}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  id="immunization-upload"
                />
                <label htmlFor="immunization-upload" className="cursor-pointer">
                  <div className="flex flex-col items-center gap-3">
                    <Upload size={40} className="text-[#2F9CC5]" />
                    {formData.uploadedFileName ? (
                      <div className="text-center">
                        <p className="text-[#8CC63F] text-lg mb-1">{t('childStep3.uploaded')}</p>
                        <p className="text-[#58595B]/70">{formData.uploadedFileName}</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <p className="text-[#58595B] text-lg mb-1">{t('childStep3.uploadPrompt')}</p>
                        <p className="text-[#58595B]/70">{t('childStep3.uploadTypes')}</p>
                      </div>
                    )}
                  </div>
                </label>
              </div>
            </div>
          </form>

          <div className="flex gap-5 pt-8 mt-8 border-t-2 border-[rgba(88,89,91,0.2)]">
            <Button
              type="button"
              onClick={() => onNavigate('child-step2')}
              variant="outline"
              className="flex-1 py-4 text-xl border-2"
            >
              {t('common.back')}
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 py-4 text-xl shadow-lg"
              disabled={submitting || uploadingFile || Boolean(dobAgeIssue)}
            >
              {submitting ? t('common.submitting') : uploadingFile ? t('common.uploading') : t('childStep3.complete')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
