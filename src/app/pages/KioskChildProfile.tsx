import React, { useMemo } from 'react';
import { Button } from '../components/Button';
import { Edit2, User, Calendar, BookOpen, School, LogOut, Eye } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchChildByIdThunk } from '../store/childrenThunks';
import { fetchAppointmentsThunk, fetchLocationsThunk } from '../store/scheduleThunks';
import { setSelectedAppointmentId } from '../store/scheduleSlice';
import { toastError } from '../utils/toast';
import { useKioskT, useKioskLocale } from '../i18n/useKioskT';

interface KioskChildProfileProps {
  onNavigate: (page: string) => void;
}

function gradeKey(v: string) {
  if (v === 'pre-k') return 'prek';
  if (v === 'k') return 'k';
  return v;
}

export default function KioskChildProfile({ onNavigate }: KioskChildProfileProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const locale = useKioskLocale();
  const token = useAppSelector(s => s.auth.token);
  const selectedChildId = useAppSelector(s => s.children.selectedChildId);
  const byId = useAppSelector(s => s.children.byId);
  const loadingChild = useAppSelector(s => s.children.loadingChild);
  const appts = useAppSelector(s => s.schedule.appointments);
  const locations = useAppSelector(s => s.schedule.locations);
  const scheduleLoading = useAppSelector(s => s.schedule.loading);

  const child: any = selectedChildId ? byId[selectedChildId] : null;

  React.useEffect(() => {
    if (!token || !selectedChildId) return;
    void Promise.all([dispatch(fetchAppointmentsThunk()), dispatch(fetchLocationsThunk())]);
  }, [dispatch, token, selectedChildId]);

  const formatServiceLabel = (raw: string) => {
    const serviceType = String(raw ?? '').trim();
    return (
      serviceType
        .replace(/_/g, ' ')
        .replace(/\b\w/g, m => m.toUpperCase()) || t('childProfile.fallbackService')
    );
  };

  const formatTimeFromSlot = (slot: string) => {
    const timeSlot = String(slot ?? '').trim();
    if (timeSlot === '9AM') return '9:00 AM';
    if (timeSlot === '10AM') return '10:00 AM';
    if (timeSlot === '11AM') return '11:00 AM';
    if (timeSlot === '12PM') return '12:00 PM';
    return timeSlot;
  };

  const locationNameForAppt = (a: any) => {
    const embedded = String(a?.location?.name ?? '').trim();
    if (embedded) return embedded;
    const lid = String(a?.locationId ?? a?.location?._id ?? a?.location?.id ?? '');
    if (!lid) return '';
    const loc = (locations ?? []).find((l: any) => String(l?.id ?? l?._id) === lid);
    return String(loc?.name ?? '').trim();
  };

  const childAppointments = useMemo(() => {
    if (!selectedChildId) return [];
    const cid = String(selectedChildId);
    const list = (appts ?? []).filter((a: any) => {
      const apptChildId = String(a?.childId ?? a?.child?._id ?? a?.child?.id ?? '');
      return apptChildId && apptChildId === cid;
    });
    return [...list].sort((a: any, b: any) => {
      const da = String(a?.date ?? '');
      const db = String(b?.date ?? '');
      if (da !== db) return db.localeCompare(da);
      return String(b?.timeSlot ?? '').localeCompare(String(a?.timeSlot ?? ''));
    });
  }, [appts, selectedChildId]);

  React.useEffect(() => {
    if (!token) return;
    if (!selectedChildId) return;
    if (child) return;
    void dispatch(fetchChildByIdThunk({ id: selectedChildId })).then(res => {
      if (fetchChildByIdThunk.rejected.match(res)) {
        const msg = (res.payload as string) || t('childProfile.errLoad');
        if (msg !== 'Unauthorized') toastError(msg);
      }
    });
  }, [dispatch, selectedChildId, child, token, t]);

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

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(locale, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const genderLabel = (g: string) => {
    const v = String(g ?? '').toLowerCase();
    if (v === 'male' || v === 'female' || v === 'other') return t(`gender.${v}`);
    return g || '—';
  };

  const gradeLabel = (gradeRaw: string) => {
    const g = String(gradeRaw ?? '');
    if (!g) return '—';
    return t(`grade.${gradeKey(g)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <img src={logoImage} alt={t('logo.alt')} className="h-16 w-auto" />
            <div className="flex gap-4">
              <Button
                onClick={() => onNavigate('my-children')}
                variant="outline"
                className="px-6 py-3 text-lg border-2"
              >
                {t('childProfile.backList')}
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

        <div className="bg-white rounded-2xl shadow-2xl p-10 mb-8">
          {!selectedChildId ? (
            <div className="text-center py-10">
              <p className="text-[#58595B]/70 text-xl">{t('childProfile.noChild')}</p>
              <Button
                onClick={() => onNavigate('my-children')}
                variant="outline"
                className="mt-6 px-8 py-4 text-lg border-2"
              >
                {t('common.back')}
              </Button>
            </div>
          ) : loadingChild && !child ? (
            <div className="text-center py-10">
              <div className="flex flex-col items-center justify-center py-8">
                <div className="w-14 h-14 rounded-full border-4 border-[#2F9CC5]/20 border-t-[#2F9CC5] animate-spin mb-5" />
                <p className="text-[#58595B] text-2xl">{t('childProfile.loading')}</p>
                <p className="text-[#58595B]/60 text-lg mt-1">{t('childProfile.wait')}</p>
              </div>
            </div>
          ) : child ? (
            <>
              <div className="flex items-start justify-between mb-10">
                <div className="flex items-start gap-8">
                  <div className="w-24 h-24 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={48} className="text-[#2F9CC5]" />
                  </div>
                  <div>
                    <h2 className="text-[#58595B] mb-3 text-3xl">
                      {String(child.firstName ?? '')} {String(child.lastName ?? '')}
                    </h2>
                    <p className="text-[#58595B]/70 text-xl">
                      {child.dateOfBirth
                        ? t('childProfile.yearsOld', undefined, { years: String(calculateAge(String(child.dateOfBirth))) })
                        : '—'}{' '}
                      • {genderLabel(String(child.gender ?? ''))}
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => onNavigate('edit-child')}
                  className="flex items-center gap-3 px-8 py-4 text-xl shadow-lg"
                >
                  <Edit2 size={24} />
                  {t('common.edit')}
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-6 flex items-start gap-4">
                    <Calendar size={28} className="text-[#2F9CC5] mt-1" />
                    <div>
                      <p className="text-lg text-[#58595B]/70 mb-2">{t('childProfile.dob')}</p>
                      <p className="text-[#58595B] text-xl">
                        {child.dateOfBirth
                          ? new Date(String(child.dateOfBirth)).toLocaleDateString(locale, {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })
                          : '—'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-6 flex items-start gap-4">
                    <BookOpen size={28} className="text-[#2F9CC5] mt-1" />
                    <div>
                      <p className="text-lg text-[#58595B]/70 mb-2">{t('childProfile.gradeLabel')}</p>
                      <p className="text-[#58595B] text-xl">{gradeLabel(String(child.gradeLevel ?? child.grade ?? ''))}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-6 flex items-start gap-4">
                    <School size={28} className="text-[#2F9CC5] mt-1" />
                    <div>
                      <p className="text-lg text-[#58595B]/70 mb-2">{t('editChild.schoolName')}</p>
                      <p className="text-[#58595B] text-xl">
                        {String(child.schoolName ?? child.school ?? '').trim() || t('childProfile.notSpecified')}
                      </p>
                    </div>
                  </div>

                  {child.medicalNotes || child.allergies || child.allergyDetails ? (
                    <div className="bg-[#FFF3CD] border-2 border-[#FFEC99] rounded-xl p-6 flex items-start gap-4">
                      <div className="w-6 h-6 flex items-center justify-center mt-1">
                        <div className="w-3 h-3 bg-[#F05A28] rounded-full" />
                      </div>
                      <div>
                        <p className="text-lg text-[#58595B]/70 mb-2">{t('childProfile.medicalNotes')}</p>
                        <p className="text-[#58595B] text-xl">
                          {String(child.medicalNotes ?? child.allergies ?? child.allergyDetails ?? '')}
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-10">
              <p className="text-[#58595B]/70 text-xl">{t('childProfile.notFound')}</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[#58595B] text-2xl">{t('childProfile.historyTitle')}</h3>
            <Button
              onClick={() => onNavigate('select-children')}
              className="flex items-center gap-3 px-8 py-4 text-xl shadow-lg"
            >
              <Calendar size={24} />
              {t('childProfile.schedule')}
            </Button>
          </div>

          <div className="space-y-6">
            {scheduleLoading && childAppointments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10">
                <div className="w-12 h-12 rounded-full border-4 border-[#2F9CC5]/20 border-t-[#2F9CC5] animate-spin mb-4" />
                <p className="text-[#58595B]/70 text-lg">{t('childProfile.loadingHistory')}</p>
              </div>
            ) : childAppointments.length === 0 ? (
              <p className="text-lg text-[#58595B]/70">{t('childProfile.noAppointments')}</p>
            ) : (
              childAppointments.map((a: any) => {
                const id = String(a.id ?? a._id ?? '');
                const statusRaw = String(a.status ?? '').toLowerCase();
                const isCancelled = statusRaw === 'cancelled';
                const isCompleted = statusRaw === 'completed';
                const statusLabel = isCancelled ? 'Cancelled' : isCompleted ? 'Completed' : 'Confirmed';
                const service = formatServiceLabel(String(a.serviceType ?? a.service ?? ''));
                const timeDisplay = formatTimeFromSlot(String(a.timeSlot ?? a.time ?? ''));
                const locName = locationNameForAppt(a);
                return (
                  <div
                    key={id}
                    className="p-8 border-2 border-[rgba(88,89,91,0.2)] rounded-xl hover:border-[#2F9CC5]/50 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-4 mb-4 flex-wrap">
                          <h4 className="text-[#58595B] text-xl">{service}</h4>
                          <span
                            className={`px-4 py-2 rounded-full text-lg ${
                              statusLabel === 'Confirmed'
                                ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                                : statusLabel === 'Completed'
                                  ? 'bg-[#2F9CC5]/10 text-[#2F9CC5]'
                                  : 'bg-[#F05A28]/10 text-[#F05A28]'
                            }`}
                          >
                            {statusLabel === 'Confirmed'
                              ? t('apptStatus.confirmed')
                              : statusLabel === 'Completed'
                                ? t('apptStatus.completed')
                                : t('apptStatus.cancelled')}
                          </span>
                        </div>
                        <p className="text-lg text-[#58595B]/70 mb-2">
                          {formatDate(String(a.date ?? ''))} {t('childProfile.at')} {timeDisplay}
                        </p>
                        {locName ? (
                          <p className="text-lg text-[#58595B]/70">
                            {t('childProfile.locationLabel')} {locName}
                          </p>
                        ) : null}
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-shrink-0 flex items-center gap-2 px-6 py-3 text-lg border-2 border-[rgba(88,89,91,0.2)] text-[#2F9CC5]"
                        onClick={() => {
                          dispatch(setSelectedAppointmentId(id));
                          onNavigate('appointment-detail');
                        }}
                      >
                        <Eye size={22} />
                        {t('childProfile.view')}
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
