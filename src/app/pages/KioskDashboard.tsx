import React, { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { Calendar, Plus, User, ClipboardList, LogOut } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchChildrenThunk } from '../store/childrenThunks';
import { setSelectedChildId } from '../store/childrenSlice';
import { fetchAppointmentsThunk, fetchLocationsThunk } from '../store/scheduleThunks';
import { setSelectedAppointmentId } from '../store/scheduleSlice';
import { toastError } from '../utils/toast';
import { useKioskT, useKioskLocale } from '../i18n/useKioskT';
import { useKioskChildLimit } from '../hooks/useKioskChildLimit';

interface KioskDashboardProps {
  onNavigate: (page: string) => void;
}

type DashboardApptCard = {
  id: string;
  childName: string;
  service: string;
  date: string;
  time: string;
  location: string;
  statusKey: 'confirmed' | 'completed' | 'cancelled';
};

export default function KioskDashboard({ onNavigate }: KioskDashboardProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const locale = useKioskLocale();
  const token = useAppSelector(s => s.auth.token);
  const children = useAppSelector(s => s.children.items);
  const appts = useAppSelector(s => s.schedule.appointments);
  const locations = useAppSelector(s => s.schedule.locations);
  const { registeredCount, plannedChildCount, showRegistrationBanner, canAddChild } = useKioskChildLimit();
  const loadingChildren = useAppSelector(s => s.children.loadingList);
  const selectedChildId = useAppSelector(s => s.children.selectedChildId);
  const [scheduleDataReady, setScheduleDataReady] = useState(false);

  const selectedChild: any = useMemo(() => {
    if (!selectedChildId) return null;
    return (children ?? []).find((c: any) => String(c?.id ?? c?._id) === selectedChildId) ?? null;
  }, [children, selectedChildId]);

  React.useEffect(() => {
    if (!token) return;
    void dispatch(fetchChildrenThunk()).then(res => {
      if (fetchChildrenThunk.rejected.match(res)) {
        const msg = (res.payload as string) || t('dashboard.loadChildrenError');
        if (msg !== 'Unauthorized') toastError(msg);
      }
    });
  }, [dispatch, token]);

  useEffect(() => {
    if (!token) {
      setScheduleDataReady(false);
      return;
    }
    let cancelled = false;
    setScheduleDataReady(false);
    void Promise.all([
      dispatch(fetchAppointmentsThunk()).unwrap().catch(() => undefined),
      dispatch(fetchLocationsThunk()).unwrap().catch(() => undefined),
    ]).finally(() => {
      if (!cancelled) setScheduleDataReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [dispatch, token]);

  // Pick a default selection when children load (if none selected).
  React.useEffect(() => {
    if (selectedChildId) return;
    const first = children[0] as any;
    const id = first?._id ?? first?.id;
    if (id) dispatch(setSelectedChildId(String(id)));
  }, [children, dispatch, selectedChildId]);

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

  const childrenAddedLine = useMemo(() => {
    if (plannedChildCount > 0) {
      return t('dashboard.childrenCount', undefined, {
        current: String(registeredCount),
        max: String(plannedChildCount),
      });
    }
    return t('dashboard.childrenCountOnly', undefined, { current: String(registeredCount) });
  }, [t, plannedChildCount, registeredCount]);

  const locationNameForAppt = (a: any) => {
    const embedded = String(a?.location?.name ?? '').trim();
    if (embedded) return embedded;
    const lid = String(a?.locationId ?? a?.location?._id ?? a?.location?.id ?? '');
    if (!lid) return '';
    const loc = (locations ?? []).find((l: any) => String(l?.id ?? l?._id) === lid);
    return String(loc?.name ?? '').trim();
  };

  const formatTimeFromSlot = (slot: string) => {
    const timeSlot = String(slot ?? '').trim();
    if (timeSlot === '9AM') return '9:00 AM';
    if (timeSlot === '10AM') return '10:00 AM';
    if (timeSlot === '11AM') return '11:00 AM';
    if (timeSlot === '12PM') return '12:00 PM';
    return timeSlot;
  };

  const upcomingAppointments = useMemo((): DashboardApptCard[] => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const list = (appts ?? []).map((a: any): DashboardApptCard | null => {
      const dateStr = String(a?.date ?? '');
      if (!dateStr) return null;
      const aptDay = new Date(dateStr);
      if (Number.isNaN(aptDay.getTime())) return null;
      aptDay.setHours(0, 0, 0, 0);
      const statusRaw = String(a.status ?? '').toLowerCase();
      const statusKey: DashboardApptCard['statusKey'] =
        statusRaw === 'cancelled' ? 'cancelled' : statusRaw === 'completed' ? 'completed' : 'confirmed';
      if (aptDay < today || statusKey === 'completed' || statusKey === 'cancelled') return null;
      const child = a.child ?? {};
      const serviceType = String(a.serviceType ?? a.service ?? '');
      const service =
        serviceType.replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase()) || t('dashboard.fallbackService');
      return {
        id: String(a.id ?? a._id),
        childName: `${String(child.firstName ?? '')} ${String(child.lastName ?? '')}`.trim() || t('common.emDash'),
        service,
        date: dateStr,
        time: formatTimeFromSlot(String(a.timeSlot ?? a.time ?? '')),
        location: locationNameForAppt(a),
        statusKey,
      };
    });
    return list.filter(Boolean) as DashboardApptCard[];
  }, [appts, locations, t]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header with Logo and Logout */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <img src={logoImage} alt={t('logo.alt')} className="h-16 w-auto" />
            <Button
              onClick={() => onNavigate('welcome')}
              variant="outline"
              className="flex items-center gap-3 px-6 py-3 text-lg border-2"
            >
              <LogOut size={24} />
              {t('dashboard.logout')}
            </Button>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="bg-white rounded-2xl shadow-2xl p-10 mb-8">
          <h2 className="text-[#58595B] mb-3 text-3xl">{t('dashboard.welcomeTitle')}</h2>
          <p className="text-[#58595B]/70 text-xl">{t('dashboard.welcomeSubtitle')}</p>
        </div>

        {/* Registration Banner — count vs account `plannedChildCount` (same idea as web useChildLimit) */}
        {showRegistrationBanner ? (
          <div className="bg-[#FEF3E8] border-2 border-[#F05A28]/20 rounded-2xl p-8 mb-8 shadow-lg">
            <div className="flex items-start gap-6 mb-6">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 bg-[#F05A28] text-white rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⚠</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-[#F05A28] mb-3 text-2xl">
                  {registeredCount === 0 ? t('dashboard.bannerTitle') : t('dashboard.bannerTitlePartial')}
                </h3>
                <p className="text-[#58595B]/90 mb-2 text-lg">
                  {registeredCount === 0
                    ? t('dashboard.bannerBody')
                    : t('dashboard.bannerBodyPartial', undefined, {
                        current: String(registeredCount),
                        max: String(plannedChildCount),
                      })}
                </p>
                <p className="text-[#58595B]/70 text-lg">
                  {t('dashboard.childrenAdded')} <span className="font-medium">{childrenAddedLine}</span>
                </p>
              </div>
            </div>
            <Button
              onClick={() => onNavigate('add-child')}
              disabled={!canAddChild}
              title={!canAddChild ? t('common.childLimitReached') : undefined}
              className="bg-[#F05A28] hover:bg-[#D04A20] text-white px-8 py-4 text-xl shadow-lg"
            >
              {t('dashboard.registerChild')}
            </Button>
          </div>
        ) : null}

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => onNavigate('my-children')}
            className="bg-white rounded-2xl border-2 border-[rgba(88,89,91,0.2)] p-8 hover:border-[#2F9CC5] hover:shadow-xl transition-all"
          >
            <User size={48} className="text-[#2F9CC5] mb-4 mx-auto" />
            <h4 className="text-[#58595B] mb-3 text-xl">{t('dashboard.manageChildren')}</h4>
            <p className="text-lg text-[#58595B]/70">
              {t('dashboard.manageChildrenSub')}
            </p>
          </button>

          <button
            onClick={() => onNavigate('select-children')}
            className="bg-white rounded-2xl border-2 border-[rgba(88,89,91,0.2)] p-8 hover:border-[#2F9CC5] hover:shadow-xl transition-all"
          >
            <Calendar size={48} className="text-[#2F9CC5] mb-4 mx-auto" />
            <h4 className="text-[#58595B] mb-3 text-xl">{t('dashboard.scheduleAppt')}</h4>
            <p className="text-lg text-[#58595B]/70">{t('dashboard.scheduleApptSub')}</p>
          </button>

          <button
            onClick={() => onNavigate('my-appointments')}
            className="bg-white rounded-2xl border-2 border-[rgba(88,89,91,0.2)] p-8 hover:border-[#2F9CC5] hover:shadow-xl transition-all"
          >
            <ClipboardList size={48} className="text-[#2F9CC5] mb-4 mx-auto" />
            <h4 className="text-[#58595B] mb-3 text-xl">{t('dashboard.viewAppts')}</h4>
            <p className="text-lg text-[#58595B]/70">{t('dashboard.viewApptsSub')}</p>
          </button>
        </div>

        {/* Child Switcher */}
        {loadingChildren ? (
          <div className="bg-white rounded-2xl shadow-2xl p-10 mb-8">
            <div className="flex flex-col items-center justify-center py-10">
              <div className="w-14 h-14 rounded-full border-4 border-[#2F9CC5]/20 border-t-[#2F9CC5] animate-spin mb-5" />
              <p className="text-[#58595B] text-2xl">{t('dashboard.loadingChildren')}</p>
              <p className="text-[#58595B]/60 text-lg mt-1">{t('dashboard.loadingMoment')}</p>
            </div>
          </div>
        ) : children.length > 0 ? (
          <div className="bg-white rounded-2xl shadow-2xl p-10 mb-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[#58595B] text-2xl">{t('dashboard.yourChildren')}</h3>
              <Button
                onClick={() => onNavigate('add-child')}
                disabled={!canAddChild}
                title={!canAddChild ? t('common.childLimitReached') : undefined}
                className="flex items-center gap-3 px-8 py-4 text-xl shadow-lg"
              >
                <Plus size={24} />
                {t('dashboard.addChild')}
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {children.map((child: any) => {
                const id = String(child?._id ?? child?.id ?? '');
                const firstName = String(child?.firstName ?? '');
                const lastName = String(child?.lastName ?? '');
                const dateOfBirth = String(child?.dateOfBirth ?? '');
                const grade = String(child?.gradeLevel ?? child?.grade ?? '');
                return (
                <button
                  key={id}
                  onClick={() => dispatch(setSelectedChildId(id))}
                  className={`p-8 rounded-xl border-2 transition-all ${
                    selectedChildId === id
                      ? 'border-[#2F9CC5] bg-[#2F9CC5]/5 shadow-lg'
                      : 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <User size={32} className="text-[#2F9CC5]" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-[#58595B] text-xl mb-2">
                        {firstName} {lastName}
                      </p>
                      <p className="text-lg text-[#58595B]/70">
                        {dateOfBirth
                          ? t('common.ageYears', undefined, { age: calculateAge(dateOfBirth) })
                          : t('common.emDash')}{' '}
                        • {grade || t('common.emDash')}
                      </p>
                    </div>
                    {selectedChildId === id && (
                      <div className="w-10 h-10 bg-[#2F9CC5] rounded-full flex items-center justify-center">
                        <span className="text-white text-2xl">✓</span>
                      </div>
                    )}
                  </div>
                </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Selected Child Overview */}
        {selectedChild && (
          <div className="bg-white rounded-2xl shadow-2xl p-10 mb-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[#58595B] text-2xl">
                {t('dashboard.childInfo', undefined, {
                  name: String(selectedChild.firstName ?? ''),
                })}
              </h3>
              <Button
                onClick={() => onNavigate('child-profile')}
                variant="outline"
                className="px-8 py-4 text-xl border-2"
              >
                {t('dashboard.viewFullProfile')}
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-6">
                <p className="text-lg text-[#58595B]/70 mb-2">{t('dashboard.age')}</p>
                <p className="text-[#58595B] text-2xl">
                  {selectedChild.dateOfBirth
                    ? t('common.ageYears', undefined, {
                        age: calculateAge(String(selectedChild.dateOfBirth)),
                      })
                    : t('common.emDash')}
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-6">
                <p className="text-lg text-[#58595B]/70 mb-2">{t('common.grade')}</p>
                <p className="text-[#58595B] text-2xl">
                  {String(selectedChild.gradeLevel ?? selectedChild.grade ?? t('common.emDash'))}
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-6">
                <p className="text-lg text-[#58595B]/70 mb-2">{t('dashboard.dob')}</p>
                <p className="text-[#58595B] text-2xl">
                  {selectedChild.dateOfBirth
                    ? new Date(String(selectedChild.dateOfBirth)).toLocaleDateString(locale)
                    : t('common.emDash')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[#58595B] text-2xl">{t('dashboard.upcoming')}</h3>
            <Button
              onClick={() => onNavigate('select-children')}
              className="flex items-center gap-3 px-8 py-4 text-xl shadow-lg"
            >
              <Calendar size={24} />
              {t('dashboard.scheduleApptBtn')}
            </Button>
          </div>

          {!scheduleDataReady ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-12 h-12 rounded-full border-4 border-[#2F9CC5]/20 border-t-[#2F9CC5] animate-spin mb-4" />
              <p className="text-[#58595B]/70 text-lg">{t('dashboard.loadingUpcoming')}</p>
            </div>
          ) : upcomingAppointments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingAppointments.map(appointment => (
                <div
                  key={appointment.id}
                  className="p-8 border-2 border-[rgba(88,89,91,0.2)] rounded-xl hover:border-[#2F9CC5]/50 hover:shadow-lg transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <h4 className="text-[#58595B] text-xl flex-1">{appointment.service}</h4>
                      <span
                        className={`px-4 py-2 rounded-full text-lg ${
                          appointment.statusKey === 'confirmed'
                            ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                            : appointment.statusKey === 'completed'
                              ? 'bg-[#2F9CC5]/10 text-[#2F9CC5]'
                              : 'bg-[#F05A28]/10 text-[#F05A28]'
                        }`}
                      >
                        {t(`apptStatus.${appointment.statusKey}`)}
                      </span>
                    </div>
                    <p className="text-lg text-[#58595B]/70">
                      {t('dashboard.childLabel')} {appointment.childName}
                    </p>
                    <p className="text-lg text-[#58595B]/70">
                      {formatDate(appointment.date)} {t('childProfile.at')} {appointment.time}
                    </p>
                    <p className="text-lg text-[#58595B]/70">
                      {t('dashboard.locationLabel')}{' '}
                      {appointment.location || t('myAppts.locationNA')}
                    </p>
                    <Button
                      onClick={() => {
                        dispatch(setSelectedAppointmentId(appointment.id));
                        onNavigate('appointment-detail');
                      }}
                      variant="outline"
                      className="w-full py-4 text-lg border-2"
                    >
                      {t('dashboard.viewDetails')}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Calendar size={64} className="text-[#58595B]/30 mx-auto mb-6" />
              <p className="text-[#58595B]/70 text-xl mb-8">{t('dashboard.noUpcoming')}</p>
              <Button
                onClick={() => onNavigate('select-children')}
                className="px-12 py-5 text-xl shadow-lg"
              >
                {t('dashboard.scheduleFirst')}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
