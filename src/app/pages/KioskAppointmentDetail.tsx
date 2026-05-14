import { Button } from '../components/Button';
import { Calendar, MapPin, Clock, CreditCard, LogOut } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchAppointmentByIdThunk } from '../store/scheduleThunks';
import { fetchChildrenThunk } from '../store/childrenThunks';
import { useKioskT, useKioskLocale } from '../i18n/useKioskT';
import { useKioskChildLimit } from '../hooks/useKioskChildLimit';

interface KioskAppointmentDetailProps {
  onNavigate: (page: string) => void;
}

export default function KioskAppointmentDetail({ onNavigate }: KioskAppointmentDetailProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const locale = useKioskLocale();
  const { canAddChild } = useKioskChildLimit();
  const token = useAppSelector(s => s.auth.token);
  const selectedId = useAppSelector(s => s.schedule.selectedAppointmentId);
  const loading = useAppSelector(s => s.schedule.loadingAppointmentDetail);
  const appt = useAppSelector(s => s.schedule.appointmentDetail) as any;

  useEffect(() => {
    if (!token) return;
    void dispatch(fetchChildrenThunk());
  }, [dispatch, token]);

  useEffect(() => {
    if (!selectedId) return;
    void dispatch(fetchAppointmentByIdThunk({ id: selectedId }));
  }, [dispatch, selectedId]);

  const view = useMemo(() => {
    const child = (appt as any)?.child ?? {};
    const location = (appt as any)?.location ?? {};
    const timeSlot = String((appt as any)?.timeSlot ?? '');
    const time =
      timeSlot === '9AM'
        ? '9:00 AM'
        : timeSlot === '10AM'
          ? '10:00 AM'
          : timeSlot === '11AM'
            ? '11:00 AM'
            : timeSlot === '12PM'
              ? '12:00 PM'
              : timeSlot || String((appt as any)?.time ?? '');
    const statusRaw = String((appt as any)?.status ?? '').toLowerCase();
    const status = statusRaw ? statusRaw[0].toUpperCase() + statusRaw.slice(1) : 'Confirmed';
    const serviceType = String((appt as any)?.serviceType ?? (appt as any)?.service ?? '');
    const service =
      serviceType
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (m) => m.toUpperCase()) || 'Appointment';

    const confirmation = String(
      (appt as any)?.confirmationNumber ?? (appt as any)?.confirmation ?? (appt as any)?.appointmentId ?? '',
    );

    const address =
      location?.address
        ? `${String(location.address ?? '')}, ${String(location.city ?? '')} ${String(location.zipCode ?? '')}`.trim()
        : '';

    return {
      childName: `${String(child.firstName ?? '')} ${String(child.lastName ?? '')}`.trim(),
      service,
      date: String((appt as any)?.date ?? ''),
      time,
      location: String(location.name ?? ''),
      locationAddress: address,
      status,
      appointmentId: confirmation,
      paymentStatus: 'Paid',
      paymentAmount: '$10.00',
      paymentMethod: 'Credit Card',
      paymentDate: String((appt as any)?.createdAt ?? '').slice(0, 10) || new Date().toISOString().slice(0, 10),
    };
  }, [appt]);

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
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <img src={logoImage} alt={t('logo.alt')} className="h-16 w-auto" />
            <div className="flex gap-4">
              <Button
                onClick={() => onNavigate('my-appointments')}
                variant="outline"
                className="px-6 py-3 text-lg border-2"
              >
                {t('apptDetail.backMyAppts')}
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
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <div className="h-10 w-10 border-4 border-[#2F9CC5]/30 border-t-[#2F9CC5] rounded-full animate-spin" />
              <p className="text-[#58595B]/70 text-xl mt-6">{t('apptDetail.loading')}</p>
            </div>
          ) : null}
          <div className="flex items-start justify-between gap-8 mb-10">
            <div className="flex-1">
              <div className="mb-6">
                <p className="text-xl text-[#58595B]/70 mb-2">{t('apptDetail.patientDetails')}</p>
                <h2 className="text-[#58595B] mb-3 text-3xl">
                  {view?.childName || t('apptDetail.defaultChild')}
                </h2>
                <p className="text-[#58595B]/70 text-xl">
                  {t('apptDetail.service')} {view?.service || ''}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Calendar size={28} className="text-[#2F9CC5]" />
                  <p className="text-[#58595B] text-xl">{formatDate(view?.date || '')}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Clock size={28} className="text-[#2F9CC5]" />
                  <div>
                    <p className="text-[#58595B] text-xl">{view?.time || ''}</p>
                    <span className="text-lg text-[#58595B]/70">{t('apptDetail.arriveEarly')}</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin size={28} className="text-[#2F9CC5] mt-1" />
                  <div>
                    {view?.location ? (
                      <>
                        <p className="text-[#58595B] text-xl">{view.location}</p>
                        {view.locationAddress ? (
                          <p className="text-lg text-[#58595B]/70">{view.locationAddress}</p>
                        ) : null}
                      </>
                    ) : (
                      <p className="text-lg text-[#58595B]/70">{t('apptDetail.locationNA')}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-6">
              <div className="bg-gradient-to-br from-[#2F9CC5] to-[#1F6FA9] rounded-2xl p-10 text-center min-w-[280px] shadow-2xl">
                <p className="text-white/80 mb-3 text-lg tracking-wide uppercase">{t('apptDetail.apptIdUpper')}</p>
                <p className="text-white text-4xl font-mono tracking-wider mb-4">
                  {view?.appointmentId || ''}
                </p>
                <p className="text-white/90 text-lg">{t('apptDetail.checkin')}</p>
              </div>
              <span className="px-6 py-3 bg-[#8CC63F]/10 text-[#8CC63F] rounded-xl text-xl border-2 border-[#8CC63F]/20">
                {view?.status || 'Confirmed'}
              </span>
            </div>
          </div>

          <div className="bg-[#FFF3CD] border-2 border-[#FFEC99] rounded-xl p-8 mb-8">
            <h3 className="text-[#58595B] mb-5 text-xl">{t('apptDetail.specialTitle')}</h3>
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

          <div className="bg-white border-2 border-[rgba(88,89,91,0.2)] rounded-xl p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#2F9CC5]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <CreditCard size={24} className="text-[#2F9CC5]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#58595B] mb-4 text-xl">{t('apptDetail.paymentTitle')}</h3>
                <div className="space-y-2 text-lg">
                  <div className="flex justify-between">
                    <span className="text-[#58595B]/70">{t('apptDetail.status')}</span>
                    <span className="text-[#58595B]">{view?.paymentStatus || t('apptSuccess.paid')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#58595B]/70">{t('apptDetail.amount')}</span>
                    <span className="text-[#58595B]">{view?.paymentAmount || '$10.00'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#58595B]/70">{t('apptDetail.method')}</span>
                    <span className="text-[#58595B]">{view?.paymentMethod || t('apptSuccess.creditCard')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#58595B]/70">{t('apptDetail.paymentDate')}</span>
                    <span className="text-[#58595B]">{view?.paymentDate || ''}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-2xl border-2 border-[rgba(88,89,91,0.2)] p-10">
          <h3 className="text-[#58595B] mb-2 text-2xl">{t('apptDetail.changesTitle')}</h3>
          <p className="text-[#58595B]/70 mb-8 text-lg">{t('apptDetail.changesBody')}</p>
          <div className="flex gap-6">
            <Button
              onClick={() => onNavigate('add-child')}
              disabled={!canAddChild}
              title={!canAddChild ? t('common.childLimitReached') : undefined}
              className="flex-1 py-5 text-xl shadow-lg"
            >
              {t('dashboard.addChild')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
