import { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { Calendar, MapPin, Clock } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { AppointmentStepper } from '../components/AppointmentStepper';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { useNavigate } from 'react-router-dom';
import {
  bookAppointmentsThunk,
  fetchAppointmentsThunk,
  fetchEventsThunk,
  fetchLocationsThunk,
} from '../store/scheduleThunks';
import { resetScheduleFlow, selectEvent, selectTimeSlot, setSelectedAppointmentId } from '../store/scheduleSlice';
import { toastError, toastSuccess } from '../utils/toast';
import { validateChildAge } from '../utils/childRegistration';
import { useKioskT, useKioskLocale } from '../i18n/useKioskT';

interface KioskScheduleAppointmentProps {
  onNavigate: (page: string) => void;
}

const TIME_SLOT_OPTIONS = [
  { id: '9AM', label: '9:00 AM' },
  { id: '10AM', label: '10:00 AM' },
  { id: '11AM', label: '11:00 AM' },
  { id: '12PM', label: '12:00 PM' },
] as const;

export default function KioskScheduleAppointment({ onNavigate }: KioskScheduleAppointmentProps) {
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const t = useKioskT();
  const locale = useKioskLocale();
  const token = useAppSelector(s => s.auth.token);
  const user = useAppSelector(s => s.auth.user as any);
  const schedule = useAppSelector(s => s.schedule);
  const children = useAppSelector(s => s.children.items);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ location: '', date: '', time: '' });
  const [scheduleReady, setScheduleReady] = useState(false);

  useEffect(() => {
    if (!token) {
      setScheduleReady(false);
      return;
    }
    let cancelled = false;
    setScheduleReady(false);
    void Promise.all([
      dispatch(fetchLocationsThunk()).unwrap().catch(() => undefined),
      dispatch(fetchEventsThunk()).unwrap().catch(() => undefined),
      dispatch(fetchAppointmentsThunk()).unwrap().catch(() => undefined),
    ]).finally(() => {
      if (!cancelled) setScheduleReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [dispatch, token]);

  const locationById = useMemo(() => {
    const m = new Map<string, any>();
    for (const l of schedule.locations ?? []) m.set(String(l.id ?? l._id), l);
    return m;
  }, [schedule.locations]);

  const availableClinics = useMemo(() => {
    return (schedule.events ?? [])
      .filter((e: any) => Boolean(e?.active) && Boolean(e?.sameDayPhysical?.enabled))
      .map((e: any) => {
        const loc = locationById.get(String(e.locationId ?? e.location?.id ?? e.location?._id));
        const locationName = String(loc?.name ?? '');
        const date = String(e.date ?? '');
        const displayDate = date
          ? new Date(date).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
          : '';
        return {
          eventId: String(e.id ?? e._id),
          location: locationName,
          locationId: String(e.locationId ?? loc?.id ?? loc?._id ?? ''),
          date,
          displayDate,
          raw: e,
        };
      })
      .filter(c => c.location && c.date)
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [schedule.events, locationById, locale]);

  const handleClinicSelect = (eventId: string, location: string, date: string) => {
    setFormData(prev => ({ ...prev, location, date, time: '' }));
    dispatch(selectEvent(eventId));
  };

  const selectedEvent = useMemo(() => {
    const id = schedule.selectedEventId;
    if (!id) return null;
    return (schedule.events ?? []).find((e: any) => String(e.id ?? e._id) === id) ?? null;
  }, [schedule.events, schedule.selectedEventId]);

  const selectedLocation = useMemo(() => {
    if (!selectedEvent) return null;
    return locationById.get(String((selectedEvent as any).locationId ?? (selectedEvent as any).location?.id ?? (selectedEvent as any).location?._id)) ?? null;
  }, [locationById, selectedEvent]);

  const timeSlots = useMemo(() => {
    const ev = selectedEvent as any;
    const sdp = ev?.sameDayPhysical;
    if (!sdp?.enabled) return [];
    const slots = sdp.slots ?? {};
    const slotEnabled = sdp.slotEnabled ?? {};
    return TIME_SLOT_OPTIONS.filter(opt => slotEnabled[opt.id] !== false).map(opt => {
      const cap = slots[opt.id] ?? {};
      const capacity = Number(cap?.capacity ?? 0);
      const booked = Number(cap?.booked ?? 0);
      const available = capacity > booked;
      const spotsLeft = Math.max(0, capacity - booked);
      return { time: opt.label, timeSlotId: opt.id, available, spotsLeft };
    });
  }, [selectedEvent]);

  const handleTimeSelect = (timeSlotId: string, label: string) => {
    setFormData(prev => ({ ...prev, time: label }));
    dispatch(selectTimeSlot(timeSlotId));
  };

  const handleNext = () => {
    if (step === 1 && formData.date && formData.location) {
      setStep(2);
    } else if (step === 2 && formData.time) {
      void (async () => {
        const currentUserId = String(user?.id ?? user?._id ?? '');
        const selectedEventId = schedule.selectedEventId;
        const selectedTimeSlot = schedule.selectedTimeSlot;
        if (!currentUserId || !selectedEventId || !selectedTimeSlot || !selectedEvent) {
          toastError(t('schedule.errSelection'));
          return;
        }

        const childrenToSchedule = (children ?? []).filter((c: any) =>
          (schedule.selectedChildIds ?? []).includes(String(c.id ?? c._id)),
        );
        if (childrenToSchedule.length === 0) {
          toastError(t('schedule.errChild'));
          return;
        }

        for (const c of childrenToSchedule) {
          const ageCheck = validateChildAge(String(c.dateOfBirth ?? ''));
          if (!ageCheck.ok) {
            toastError(ageCheck.message);
            return;
          }
        }

        const locationId = String(
          (selectedEvent as any)?.locationId ?? (selectedLocation as any)?.id ?? (selectedLocation as any)?._id ?? '',
        );
        const eventDate = String((selectedEvent as any)?.date ?? '');

        const requiredCapacity = schedule.scheduleMode === 'all' ? childrenToSchedule.length : 1;
        const sdp = (selectedEvent as any)?.sameDayPhysical;
        const sameDaySlots = sdp?.enabled ? sdp.slots ?? {} : {};
        const slotCap = Number(sameDaySlots?.[selectedTimeSlot]?.capacity ?? 0);
        const slotBooked = Number(sameDaySlots?.[selectedTimeSlot]?.booked ?? 0);
        if (slotCap - slotBooked < requiredCapacity) {
          toastError(t('schedule.errCapacity'));
          return;
        }

        const payloads = childrenToSchedule.slice(0, schedule.scheduleMode === 'all' ? childrenToSchedule.length : 1).map((child: any) => ({
          childId: String(child.id ?? child._id),
          parentId: currentUserId,
          locationId,
          eventId: String((selectedEvent as any).id ?? (selectedEvent as any)._id),
          date: eventDate,
          timeSlot: selectedTimeSlot,
          serviceType: child.assignedServiceType,
          status: 'confirmed',
          registrationSource: 'kiosk',
        }));

        const res = await dispatch(
          bookAppointmentsThunk({
            appointments: payloads,
            mode: schedule.scheduleMode === 'all' ? 'bulk' : 'single',
          }),
        );

        if (bookAppointmentsThunk.rejected.match(res)) {
          const msg = (res.payload as string) || t('schedule.errBook');
          toastError(msg);
          return;
        }

        const createdList = (res.payload as any)?.appointments ?? [];
        const firstId = String(createdList?.[0]?.id ?? createdList?.[0]?._id ?? '');
        if (firstId) dispatch(setSelectedAppointmentId(firstId));
        toastSuccess(t('schedule.toastBooked'));
        dispatch(resetScheduleFlow());
        nav('/kiosk/appointment-detail', { replace: true });
      })();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onNavigate('select-children');
    }
  };

  const selectedClinic = availableClinics.find((c) => c.location === formData.location && c.date === formData.date);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <img src={logoImage} alt={t('logo.alt')} className="h-16 w-auto" />
        </div>

        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-2xl p-10">
            <AppointmentStepper currentStep={2} />
            <h2 className="text-[#58595B] mb-2 text-2xl">{t('schedule.step1Title')}</h2>
            <p className="text-[#58595B]/70 mb-8 text-lg">{t('schedule.step1Sub')}</p>

            <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-4 scrollbar-hide">
              {!scheduleReady ? (
                <div className="flex flex-col items-center justify-center py-16 px-4">
                  <div className="w-12 h-12 rounded-full border-4 border-[#2F9CC5]/20 border-t-[#2F9CC5] animate-spin mb-4" />
                  <p className="text-[#58595B]/80 text-lg text-center">{t('schedule.loadingLocations')}</p>
                </div>
              ) : availableClinics.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 px-4 rounded-xl border-2 border-[rgba(88,89,91,0.15)] bg-[#F5F5F5]/80">
                  <MapPin className="text-[#58595B]/40 mb-4" size={40} />
                  <p className="text-[#58595B] text-xl text-center font-medium mb-2">{t('schedule.noLocationsAvailable')}</p>
                  <p className="text-[#58595B]/70 text-lg text-center max-w-xl">{t('schedule.noLocationsAvailableSub')}</p>
                </div>
              ) : (
                availableClinics.map((clinic, index) => (
                  <button
                    key={index}
                    onClick={() => handleClinicSelect(clinic.eventId, clinic.location, clinic.date)}
                    className={`w-full p-6 rounded-xl border-2 text-left transition-all ${
                      formData.location === clinic.location && formData.date === clinic.date
                        ? 'border-[#2F9CC5] bg-[#2F9CC5]/5 shadow-lg'
                        : 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <MapPin className="text-[#2F9CC5] mt-1" size={28} />
                      <div className="flex-1">
                        <p className="text-[#58595B] text-xl mb-2">{clinic.location}</p>
                        <div className="flex items-center gap-2 text-[#58595B]/70 text-lg">
                          <Calendar size={20} />
                          <span>{clinic.displayDate}</span>
                        </div>
                      </div>
                      {formData.location === clinic.location && formData.date === clinic.date && (
                        <div className="w-8 h-8 bg-[#2F9CC5] rounded-full flex items-center justify-center">
                          <span className="text-white text-xl">✓</span>
                        </div>
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>

            <div className="flex gap-5 pt-8 mt-8 border-t-2 border-[rgba(88,89,91,0.2)]">
              <Button onClick={handleBack} variant="outline" className="flex-1 py-4 text-xl border-2">
                {t('common.back')}
              </Button>
              <Button
                onClick={handleNext}
                disabled={!formData.location || !formData.date}
                className="flex-1 py-4 text-xl shadow-lg"
              >
                {t('schedule.nextTime')}
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-2xl p-10">
            <AppointmentStepper currentStep={3} />
            <h2 className="text-[#58595B] mb-2 text-2xl">{t('schedule.step2Title')}</h2>
            <p className="text-[#58595B]/70 mb-8 text-lg">{t('schedule.step2Sub')}</p>

            {!selectedEvent || !selectedClinic ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 mb-8 rounded-xl border-2 border-[rgba(88,89,91,0.15)] bg-[#F5F5F5]/80">
                <MapPin className="text-[#58595B]/40 mb-4" size={40} />
                <p className="text-[#58595B] text-xl text-center font-medium mb-2">{t('schedule.noLocationsAvailable')}</p>
                <p className="text-[#58595B]/70 text-lg text-center max-w-xl">{t('schedule.noLocationsAvailableSub')}</p>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-6 mb-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-[#2F9CC5]" size={24} />
                    <div>
                      <p className="text-[#58595B] text-lg">{selectedClinic.location}</p>
                      <p className="text-[#58595B]/70">{selectedClinic.displayDate}</p>
                    </div>
                  </div>
                </div>

                {timeSlots.length === 0 ? (
                  <p className="text-center text-[#58595B]/80 text-xl mb-8 max-w-2xl mx-auto">{t('schedule.noSameDaySlots')}</p>
                ) : (
                  <div className="grid grid-cols-2 gap-6 mb-8 max-w-2xl mx-auto">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.timeSlotId}
                        onClick={() => handleTimeSelect(slot.timeSlotId, slot.time)}
                        disabled={!slot.available}
                        className={`relative p-8 rounded-xl border-2 transition-all ${
                          formData.time === slot.time
                            ? 'border-[#2F9CC5] bg-[#2F9CC5]/5 shadow-lg'
                            : slot.available
                              ? 'border-[rgba(88,89,91,0.2)] hover:border-[#2F9CC5]/50 hover:shadow-md'
                              : 'border-[rgba(88,89,91,0.1)] bg-[#F5F5F5] opacity-50 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex flex-col items-center gap-3">
                          <Clock className={slot.available ? 'text-[#2F9CC5]' : 'text-[#58595B]/40'} size={32} />
                          <span className={`text-2xl ${formData.time === slot.time ? 'text-[#2F9CC5]' : 'text-[#58595B]'}`}>
                            {slot.time}
                          </span>
                          {slot.available && (
                            <span className="text-lg text-[#2F9CC5]">
                              {t('schedule.spotsLeft', undefined, { count: String(slot.spotsLeft) })}
                            </span>
                          )}
                        </div>

                        {formData.time === slot.time && (
                          <div className="absolute top-4 right-4 w-8 h-8 bg-[#2F9CC5] rounded-full flex items-center justify-center">
                            <span className="text-white text-lg">✓</span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}

            <div className="flex gap-5 pt-8 border-t-2 border-[rgba(88,89,91,0.2)]">
              <Button onClick={handleBack} variant="outline" className="flex-1 py-4 text-xl border-2" disabled={schedule.booking}>
                {t('common.back')}
              </Button>
              <Button
                onClick={handleNext}
                disabled={!selectedEvent || !selectedClinic || !formData.time || schedule.booking}
                className="flex-1 py-4 text-xl shadow-lg"
              >
                {schedule.booking ? t('schedule.booking') : t('schedule.confirm')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
