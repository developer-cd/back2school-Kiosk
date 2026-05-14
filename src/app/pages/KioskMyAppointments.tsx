import { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { Calendar, MapPin, Clock, User, Eye, LogOut } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchAppointmentsThunk } from '../store/scheduleThunks';
import { setSelectedAppointmentId } from '../store/scheduleSlice';
import { useKioskT, useKioskLocale } from '../i18n/useKioskT';

interface KioskMyAppointmentsProps {
  onNavigate: (page: string) => void;
}

interface AppointmentCard {
  id: string;
  childId: string;
  childName: string;
  service: string;
  date: string;
  time: string;
  location: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

export default function KioskMyAppointments({ onNavigate }: KioskMyAppointmentsProps) {
  const dispatch = useAppDispatch();
  const t = useKioskT();
  const locale = useKioskLocale();
  const token = useAppSelector(s => s.auth.token);
  const appts = useAppSelector(s => s.schedule.appointments);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  useEffect(() => {
    if (!token) return;
    void dispatch(fetchAppointmentsThunk());
  }, [dispatch, token]);

  const appointments: AppointmentCard[] = useMemo(() => {
    return (appts ?? []).map((a: any) => {
      const child = a.child ?? {};
      const location = a.location ?? {};
      const statusRaw = String(a.status ?? '').toLowerCase();
      const status: AppointmentCard['status'] =
        statusRaw === 'cancelled' ? 'Cancelled' : statusRaw === 'completed' ? 'Completed' : 'Confirmed';
      const serviceType = String(a.serviceType ?? a.service ?? '');
      const service =
        serviceType
          .replace(/_/g, ' ')
          .replace(/\b\w/g, (m) => m.toUpperCase()) || 'Appointment';
      const timeSlot = String(a.timeSlot ?? a.time ?? '');
      const time =
        timeSlot === '9AM'
          ? '9:00 AM'
          : timeSlot === '10AM'
            ? '10:00 AM'
            : timeSlot === '11AM'
              ? '11:00 AM'
              : timeSlot === '12PM'
                ? '12:00 PM'
                : timeSlot;
      return {
        id: String(a.id ?? a._id),
        childId: String(a.childId ?? child.id ?? child._id ?? ''),
        childName: `${String(child.firstName ?? '')} ${String(child.lastName ?? '')}`.trim(),
        service,
        date: String(a.date ?? ''),
        time,
        location: String(location.name ?? a.locationName ?? '').trim(),
        status,
      };
    });
  }, [appts]);

  const today = new Date();

  const upcomingAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.date);
    return aptDate >= today && apt.status !== 'Completed' && apt.status !== 'Cancelled';
  });

  const pastAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.date);
    return aptDate < today || apt.status === 'Completed' || apt.status === 'Cancelled';
  });

  const filteredAppointments =
    filter === 'upcoming' ? upcomingAppointments : filter === 'past' ? pastAppointments : appointments;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-[#8CC63F]/10 text-[#8CC63F]';
      case 'Completed':
        return 'bg-[#2F9CC5]/10 text-[#2F9CC5]';
      case 'Cancelled':
        return 'bg-[#F05A28]/10 text-[#F05A28]';
      default:
        return 'bg-[#58595B]/10 text-[#58595B]';
    }
  };

  const emptyMessage =
    filter === 'upcoming' ? t('myAppts.emptyUpcoming') : filter === 'past' ? t('myAppts.emptyPast') : t('myAppts.emptyAll');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <img src={logoImage} alt={t('logo.alt')} className="h-16 w-auto" />
            <div className="flex gap-4">
              <Button
                onClick={() => onNavigate('dashboard')}
                variant="outline"
                className="px-6 py-3 text-lg border-2"
              >
                {t('myAppts.backDashboard')}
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
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[#58595B] mb-3 text-3xl">{t('myAppts.title')}</h2>
              <p className="text-[#58595B]/70 text-xl">{t('myAppts.subtitle')}</p>
            </div>
            <Button
              onClick={() => onNavigate('select-children')}
              className="flex items-center gap-3 px-8 py-5 text-xl shadow-lg"
            >
              <Calendar size={24} />
              {t('myAppts.scheduleNew')}
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-4 mb-8 inline-flex gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-10 py-4 rounded-xl text-xl transition-all ${
              filter === 'all' ? 'bg-[#2F9CC5] text-white shadow-lg' : 'text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            {t('myAppts.filterCount', undefined, { label: t('myAppts.filterAll'), count: appointments.length })}
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-10 py-4 rounded-xl text-xl transition-all ${
              filter === 'upcoming' ? 'bg-[#2F9CC5] text-white shadow-lg' : 'text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            {t('myAppts.filterCount', undefined, {
              label: t('myAppts.filterUpcoming'),
              count: upcomingAppointments.length,
            })}
          </button>
          <button
            onClick={() => setFilter('past')}
            className={`px-10 py-4 rounded-xl text-xl transition-all ${
              filter === 'past' ? 'bg-[#2F9CC5] text-white shadow-lg' : 'text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            {t('myAppts.filterCount', undefined, { label: t('myAppts.filterPast'), count: pastAppointments.length })}
          </button>
        </div>

        {filteredAppointments.length > 0 ? (
          <div className="space-y-6">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white rounded-2xl border-2 border-[rgba(88,89,91,0.2)] p-10 hover:border-[#2F9CC5]/50 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-6">
                      <h3 className="text-[#58595B] text-2xl">{appointment.service}</h3>
                      <span className={`px-5 py-2 rounded-full text-lg ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="flex items-start gap-3">
                        <User size={24} className="text-[#2F9CC5] mt-1" />
                        <div>
                          <p className="text-lg text-[#58595B]/70 mb-1">{t('common.child')}</p>
                          <p className="text-lg text-[#58595B]">{appointment.childName}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Calendar size={24} className="text-[#2F9CC5] mt-1" />
                        <div>
                          <p className="text-lg text-[#58595B]/70 mb-1">{t('common.date')}</p>
                          <p className="text-lg text-[#58595B]">
                            {new Date(appointment.date).toLocaleDateString(locale)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock size={24} className="text-[#2F9CC5] mt-1" />
                        <div>
                          <p className="text-lg text-[#58595B]/70 mb-1">{t('common.time')}</p>
                          <p className="text-lg text-[#58595B]">{appointment.time}</p>
                        </div>
                      </div>

                      {appointment.location ? (
                        <div className="flex items-start gap-3">
                          <MapPin size={24} className="text-[#2F9CC5] mt-1" />
                          <div>
                            <p className="text-lg text-[#58595B]/70 mb-1">{t('common.location')}</p>
                            <p className="text-lg text-[#58595B]">{appointment.location}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start gap-3">
                          <div>
                            <p className="text-lg text-[#58595B]/70 mb-1">{t('common.location')}</p>
                            <p className="text-lg text-[#58595B]/70">{t('myAppts.locationNA')}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="ml-6 flex items-center gap-3 px-8 py-4 text-lg border-2"
                    onClick={() => {
                      dispatch(setSelectedAppointmentId(appointment.id));
                      onNavigate('appointment-detail');
                    }}
                  >
                    <Eye size={20} />
                    {t('myAppts.viewDetails')}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-2xl p-16">
            <div className="text-center">
              <Calendar size={80} className="text-[#58595B]/30 mx-auto mb-6" />
              <h3 className="text-[#58595B] mb-4 text-2xl">{t('myAppts.emptyTitle')}</h3>
              <p className="text-[#58595B]/70 text-xl mb-8">{emptyMessage}</p>
              <Button onClick={() => onNavigate('select-children')} className="px-12 py-5 text-xl shadow-lg">
                {t('dashboard.scheduleFirst')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
