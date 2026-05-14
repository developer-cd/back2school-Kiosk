import React, { useMemo } from 'react';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { LogOut } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchChildByIdThunk, updateChildThunk } from '../store/childrenThunks';
import { toastError, toastSuccess } from '../utils/toast';
import { useKioskT } from '../i18n/useKioskT';

interface KioskEditChildProps {
  onNavigate: (page: string) => void;
}

const GENDER_VALUES = ['', 'male', 'female', 'other'] as const;
const GRADE_VALUES = ['', 'pre-k', 'k', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] as const;

function gradeKey(v: string) {
  if (v === 'pre-k') return 'prek';
  if (v === 'k') return 'k';
  return v;
}

export default function KioskEditChild({ onNavigate }: KioskEditChildProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const selectedChildId = useAppSelector(s => s.children.selectedChildId);
  const byId = useAppSelector(s => s.children.byId);
  const loadingChild = useAppSelector(s => s.children.loadingChild);

  const child: any = selectedChildId ? byId[selectedChildId] : null;

  const genderOptions = useMemo(
    () =>
      GENDER_VALUES.map(value => ({
        value,
        label: value ? t(`gender.${value}`) : t('childStep1.placeholderSelect'),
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

  const [saving, setSaving] = React.useState(false);
  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    grade: '',
    school: '',
    allergies: '',
  });

  React.useEffect(() => {
    if (!selectedChildId) return;
    if (child) return;
    void dispatch(fetchChildByIdThunk({ id: selectedChildId })).then(res => {
      if (fetchChildByIdThunk.rejected.match(res)) {
        toastError((res.payload as string) || t('editChild.errLoad'));
      }
    });
  }, [dispatch, selectedChildId, child, t]);

  React.useEffect(() => {
    if (!child) return;
    setFormData({
      firstName: String(child.firstName ?? ''),
      lastName: String(child.lastName ?? ''),
      dateOfBirth: String(child.dateOfBirth ?? ''),
      gender: String(child.gender ?? ''),
      grade: String(child.gradeLevel ?? child.grade ?? ''),
      school: String(child.schoolName ?? child.school ?? ''),
      allergies: String(child.allergies ?? child.medicalNotes ?? child.allergyDetails ?? ''),
    });
  }, [child]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    if (!selectedChildId) {
      toastError(t('editChild.errNoChild'));
      onNavigate('my-children');
      return;
    }
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.dateOfBirth.trim() ||
      !formData.gender.trim() ||
      !formData.grade.trim() ||
      !formData.school.trim()
    ) {
      toastError(t('editChild.errFields'));
      return;
    }

    setSaving(true);
    const res = await dispatch(
      updateChildThunk({
        id: selectedChildId,
        updates: {
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          dateOfBirth: formData.dateOfBirth,
          gender: formData.gender,
          gradeLevel: formData.grade,
          school: formData.school.trim(),
          schoolName: formData.school.trim(),
          allergies: formData.allergies.trim(),
        },
      }),
    );

    if (updateChildThunk.rejected.match(res)) {
      toastError((res.payload as string) || t('editChild.errSave'));
      setSaving(false);
      return;
    }

    toastSuccess(t('editChild.toastOk'));
    setSaving(false);
    onNavigate('child-profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <img src={logoImage} alt={t('logo.alt')} className="h-16 w-auto" />
            <div className="flex gap-4">
              <Button
                onClick={() => onNavigate('child-profile')}
                variant="outline"
                className="px-6 py-3 text-lg border-2"
              >
                {t('editChild.backProfile')}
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

        <div className="bg-white rounded-2xl shadow-2xl p-10">
          {!selectedChildId ? (
            <div className="text-center py-10">
              <p className="text-[#58595B]/70 text-xl">{t('editChild.noChild')}</p>
              <Button
                onClick={() => onNavigate('my-children')}
                variant="outline"
                className="mt-6 px-8 py-4 text-lg border-2"
              >
                {t('common.back')}
              </Button>
            </div>
          ) : loadingChild && !child ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-14 h-14 rounded-full border-4 border-[#2F9CC5]/20 border-t-[#2F9CC5] animate-spin mb-5" />
              <p className="text-[#58595B] text-2xl">{t('editChild.loading')}</p>
              <p className="text-[#58595B]/60 text-lg mt-1">{t('editChild.wait')}</p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-[#58595B] mb-3 text-3xl">{t('editChild.title')}</h2>
                <p className="text-[#58595B]/70 text-xl">{t('editChild.subtitle')}</p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-8 max-h-[55vh] overflow-y-auto pr-4 scrollbar-hide"
              >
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
                      onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                      required
                    />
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
                      {t('childStep3.grade')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <CustomSelect
                      options={gradeOptions}
                      value={formData.grade}
                      onChange={(value) => handleChange('grade', value)}
                      placeholder={t('editChild.placeholderGrade')}
                    />
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-3 text-lg">
                      {t('editChild.schoolName')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.school}
                      onChange={(e) => handleChange('school', e.target.value)}
                      placeholder={t('childStep3.placeholderSchool')}
                      className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#58595B] mb-3 text-lg">{t('editChild.allergies')}</label>
                  <textarea
                    value={formData.allergies}
                    onChange={(e) => handleChange('allergies', e.target.value)}
                    placeholder={t('editChild.allergiesPlaceholder')}
                    rows={4}
                    className="w-full px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-4 focus:ring-[#2F9CC5]/20 transition-all shadow-md"
                  />
                </div>
              </form>

              <div className="flex gap-6 pt-8 mt-8 border-t-2 border-[rgba(88,89,91,0.2)]">
                <Button
                  type="button"
                  onClick={() => onNavigate('child-profile')}
                  variant="outline"
                  className="flex-1 py-5 text-xl border-2"
                  disabled={saving}
                >
                  {t('common.cancel')}
                </Button>
                <Button onClick={handleSubmit} className="flex-1 py-5 text-xl shadow-lg" disabled={saving}>
                  {saving ? (
                    <span className="inline-flex items-center justify-center gap-3">
                      <span className="w-6 h-6 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      {t('common.saving')}
                    </span>
                  ) : (
                    t('editChild.save')
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
