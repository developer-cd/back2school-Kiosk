import { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { Calendar, MapPin, Clock, CheckCircle, CreditCard, ArrowLeft } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppSelector } from '../store/hooks';
import { resetScheduleFlow } from '../store/scheduleSlice';
import { useAppDispatch } from '../store/hooks';
import { useKioskT, useKioskLocale } from '../i18n/useKioskT';

interface KioskAppointmentSuccessProps {
  onNavigate: (page: string) => void;
}

export default function KioskAppointmentSuccess({ onNavigate }: KioskAppointmentSuccessProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const locale = useKioskLocale();
  const schedule = useAppSelector(s => s.schedule);
  const events = useAppSelector(s => s.schedule.events);
  const locations = useAppSelector(s => s.schedule.locations);
  const [appointmentId, setAppointmentId] = useState('');

  useEffect(() => {
    const id = schedule.lastBookedConfirmationNumber;
    if (id) setAppointmentId(id);
  }, [schedule.lastBookedConfirmationNumber]);

  useEffect(() => {
    return () => {
      dispatch(resetScheduleFlow());
    };
  }, [dispatch]);

  const selectedEvent = useMemo(() => {
    const eventId = schedule.selectedEventId;
    if (!eventId) return null;
    return (events ?? []).find((e: any) => String(e.id ?? e._id) === eventId) ?? null;
  }, [events, schedule.selectedEventId]);

  const location = useMemo(() => {
    const locId = String((selectedEvent as any)?.locationId ?? '');
    if (!locId) return null;
    return (locations ?? []).find((l: any) => String(l.id ?? l._id) === locId) ?? null;
  }, [locations, selectedEvent]);

  const appointmentLocation = String((location as any)?.name ?? 'Lincoln Elementary School');
  const appointmentDate = String((selectedEvent as any)?.date ?? '2026-08-25');
  const appointmentTimeSlot = String(schedule.selectedTimeSlot ?? '');
  const appointmentTime =
    appointmentTimeSlot === '9AM'
      ? '9:00 AM'
      : appointmentTimeSlot === '10AM'
        ? '10:00 AM'
        : appointmentTimeSlot === '11AM'
          ? '11:00 AM'
          : appointmentTimeSlot === '12PM'
            ? '12:00 PM'
            : appointmentTimeSlot || '10:00 AM';

  const mockAppointment = {
    date: appointmentDate,
    time: appointmentTime,
    location: appointmentLocation,
    locationAddress: String(
      (location as any)?.address
        ? `${String((location as any)?.address ?? '')}, ${String((location as any)?.city ?? '')} ${String(
            (location as any)?.zipCode ?? '',
          )}`.trim()
        : '123 School St, Tampa, FL 33601',
    ),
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-5xl mx-auto">
        <div className="mb-8">
          <Button
            onClick={() => onNavigate('my-appointments')}
            variant="outline"
            className="flex items-center gap-3 px-8 py-4 text-xl border-2"
          >
            <ArrowLeft size={24} />
            {t('apptSuccess.backAppts')}
          </Button>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-12">
          <div className="text-center mb-8">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto mx-auto mb-6" />
          </div>

          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-[#8CC63F] to-[#6FA830] rounded-full flex items-center justify-center shadow-2xl">
              <CheckCircle size={64} className="text-white" strokeWidth={2.5} />
            </div>
          </div>

          <div className="text-center mb-10">
            <h1 className="text-[#58595B] mb-3 text-4xl">{t('apptSuccess.title')}</h1>
            <p className="text-[#58595B]/70 text-xl">{t('apptSuccess.scheduledSubtitle')}</p>
          </div>

          <div className="bg-gradient-to-br from-[#2F9CC5] to-[#1F6FA9] rounded-2xl p-10 mb-10 shadow-2xl">
            <p className="text-white/80 text-center mb-3 text-lg tracking-wide uppercase">
              {t('apptSuccess.apptIdLabel')}
            </p>
            <p className="text-white text-center text-5xl font-mono tracking-wider mb-4">
              {appointmentId}
            </p>
            <p className="text-white/90 text-center text-lg">{t('apptSuccess.checkin')}</p>
          </div>

          <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-10 mb-10 shadow-inner">
            <h2 className="text-[#58595B] mb-8 text-2xl text-center">{t('apptSuccess.details')}</h2>

            <div className="space-y-6">
              <div className="flex items-center gap-5 bg-white rounded-lg p-6 shadow-md">
                <div className="w-14 h-14 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar size={28} className="text-[#2F9CC5]" />
                </div>
                <div className="flex-1">
                  <p className="text-[#58595B]/70 mb-1 text-sm">{t('common.date')}</p>
                  <p className="text-[#58595B] text-xl">{formatDate(mockAppointment.date)}</p>
                </div>
              </div>

              <div className="flex items-center gap-5 bg-white rounded-lg p-6 shadow-md">
                <div className="w-14 h-14 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={28} className="text-[#2F9CC5]" />
                </div>
                <div className="flex-1">
                  <p className="text-[#58595B]/70 mb-1 text-sm">{t('common.time')}</p>
                  <p className="text-[#58595B] text-xl">{mockAppointment.time}</p>
                  <p className="text-[#58595B]/70 text-sm mt-1">{t('apptSuccess.arriveEarly')}</p>
                </div>
              </div>

              <div className="flex items-start gap-5 bg-white rounded-lg p-6 shadow-md">
                <div className="w-14 h-14 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={28} className="text-[#2F9CC5]" />
                </div>
                <div className="flex-1">
                  <p className="text-[#58595B]/70 mb-1 text-sm">{t('common.location')}</p>
                  <p className="text-[#58595B] text-xl">{mockAppointment.location}</p>
                  <p className="text-[#58595B]/70 text-lg mt-1">{mockAppointment.locationAddress}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#FFF3CD] border-2 border-[#FFEC99] rounded-xl p-8 mb-8">
            <h3 className="text-[#58595B] mb-5 text-xl">{t('apptSuccess.specialTitle')}</h3>
            <ul className="space-y-3 text-[#58595B] text-lg">
              <li className="flex items-start gap-3">
                <span className="text-[#F05A28] text-xl">•</span>
                <span>{t('apptDetail.inst1')}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F05A28] text-xl">•</span>
                <span>{t('apptDetail.inst2')}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F05A28] text-xl">•</span>
                <span>{t('apptDetail.inst3')}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F05A28] text-xl">•</span>
                <span>{t('apptDetail.inst4')}</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border-2 border-[rgba(88,89,91,0.2)] rounded-xl p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#2F9CC5]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <CreditCard size={24} className="text-[#2F9CC5]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#58595B] mb-4 text-xl">{t('apptDetail.paymentTitle')}</h3>
                <div className="space-y-2 text-lg">
                  <div className="flex justify-between">
                    <span className="text-[#58595B]/70">{t('apptDetail.status')}</span>
                    <span className="text-[#58595B]">{t('apptSuccess.paid')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#58595B]/70">{t('apptDetail.amount')}</span>
                    <span className="text-[#58595B]">$10.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#58595B]/70">{t('apptDetail.method')}</span>
                    <span className="text-[#58595B]">{t('apptSuccess.creditCard')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#58595B]/70">{t('apptDetail.paymentDate')}</span>
                    <span className="text-[#58595B]">{new Date().toISOString().split('T')[0]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] border-2 border-[rgba(88,89,91,0.2)] rounded-xl p-8">
            <h3 className="text-[#58595B] mb-2 text-xl">{t('apptSuccess.changesTitle')}</h3>
            <p className="text-[#58595B]/70 mb-6 text-lg">{t('apptSuccess.changesBody')}</p>
            <Button onClick={() => onNavigate('my-appointments')} className="w-full py-4 text-xl shadow-lg">
              {t('apptSuccess.viewApptsButton')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
