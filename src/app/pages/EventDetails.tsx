import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { DashboardLayout } from '../components/DashboardLayout';
import { ArrowLeft, Calendar, MapPin, Edit2, Trash2, X } from 'lucide-react';

interface Event {
  id: string;
  name: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'Active' | 'Inactive';
}

interface TimeSlot {
  time: string;
  capacity: number;
  booked: number;
}

export default function EventDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  
  // Get event from navigation state or use fallback
  const event: Event | undefined = location.state?.event;

  // Toggle states
  const [eventActive, setEventActive] = useState(true);
  const [sameDayPhysicals, setSameDayPhysicals] = useState(true);
  const [isEditCapacityModalOpen, setIsEditCapacityModalOpen] = useState(false);

  // Time slots data with enabled state
  const [timeSlots, setTimeSlots] = useState([
    { time: '9AM', capacity: 25, booked: 25, enabled: true },
    { time: '10AM', capacity: 25, booked: 16, enabled: true },
    { time: '11AM', capacity: 25, booked: 10, enabled: true },
    { time: '12PM', capacity: 25, booked: 5, enabled: true },
  ]);

  // Same-day physical slots
  const [sameDaySlots, setSameDaySlots] = useState([
    { time: '9AM', capacity: 5, booked: 0 },
    { time: '10AM', capacity: 5, booked: 0 },
    { time: '11AM', capacity: 5, booked: 0 },
    { time: '12PM', capacity: 5, booked: 0 },
  ]);

  // Modal form data
  const [editLocation, setEditLocation] = useState('North Tampa – Pizzo K-8 School');
  const [editDate, setEditDate] = useState('07/11/2026');

  if (!event) {
    return (
      <DashboardLayout title="Event Details">
        <div className="text-center py-16">
          <p className="text-[#58595B]/70">Event not found</p>
          <button
            onClick={() => navigate('/admin/events')}
            className="mt-4 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
          >
            Back to Events
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const getProgressColor = (booked: number, capacity: number) => {
    const percentage = (booked / capacity) * 100;
    if (percentage >= 80) return '#F05A28'; // Orange for high capacity
    if (percentage >= 50) return '#2F9CC5'; // Blue for medium
    return '#8CC63F'; // Green for low
  };

  return (
    <DashboardLayout title="Event Details">
      {/* Edit Event Details & Capacities Modal */}
      {isEditCapacityModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-between">
              <h2 className="text-[#58595B]">Edit Event Details & Capacities</h2>
              <button
                onClick={() => setIsEditCapacityModalOpen(false)}
                className="text-[#58595B] hover:text-[#F05A28] transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Location and Event Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#58595B] mb-2">Location</label>
                  <select
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5]"
                  >
                    <option>North Tampa – Pizzo K-8 Sch</option>
                    <option>Plant City – Swindle Medical Center</option>
                    <option>Ruskin – Lennard High School</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#58595B] mb-2">Event Date</label>
                  <input
                    type="text"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5]"
                  />
                </div>
              </div>

              {/* Instruction Text */}
              <p className="text-sm text-[#58595B]/70">
                Adjust the maximum capacity and enable/disable each time slot. Note: You cannot set capacity lower than the currently booked amount.
              </p>

              {/* Time Slots Grid */}
              <div className="grid grid-cols-2 gap-6">
                {timeSlots.map((slot, index) => (
                  <div key={slot.time} className="space-y-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#58595B] font-medium">{slot.time}</span>
                      <label className="flex items-center gap-2 ml-auto">
                        <input
                          type="checkbox"
                          checked={slot.enabled}
                          onChange={(e) => {
                            const newSlots = [...timeSlots];
                            newSlots[index].enabled = e.target.checked;
                            setTimeSlots(newSlots);
                          }}
                          className="w-4 h-4 text-[#2F9CC5] border-[rgba(88,89,91,0.2)] rounded focus:ring-[#2F9CC5]"
                        />
                        <span className="text-sm text-[#58595B]">Enabled</span>
                      </label>
                    </div>
                    <label className="block text-sm text-[#58595B]/70 mb-1">
                      Capacity (Booked: {slot.booked})
                    </label>
                    <input
                      type="number"
                      value={slot.capacity}
                      onChange={(e) => {
                        const newSlots = [...timeSlots];
                        newSlots[index].capacity = parseInt(e.target.value) || 0;
                        setTimeSlots(newSlots);
                      }}
                      className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5]"
                    />
                  </div>
                ))}
              </div>

              {/* Same-Day Physical Capacities */}
              <div className="pt-4">
                <h3 className="text-[#2F9CC5] mb-4">Same-Day Physical Capacities</h3>
                <div className="grid grid-cols-2 gap-6">
                  {sameDaySlots.map((slot, index) => (
                    <div key={slot.time} className="space-y-2">
                      <label className="block text-sm text-[#58595B]/70 mb-1">
                        {slot.time} Capacity (Booked: {slot.booked})
                      </label>
                      <input
                        type="number"
                        value={slot.capacity}
                        onChange={(e) => {
                          const newSlots = [...sameDaySlots];
                          newSlots[index].capacity = parseInt(e.target.value) || 0;
                          setSameDaySlots(newSlots);
                        }}
                        className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white border-t border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setIsEditCapacityModalOpen(false)}
                className="px-6 py-2 text-[#58595B] hover:bg-[#F5F5F5] transition-colors rounded"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsEditCapacityModalOpen(false);
                }}
                className="px-6 py-2 bg-[#2F9CC5] text-white rounded hover:bg-[#1F6FA9] transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/events')}
          className="flex items-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Events</span>
        </button>
      </div>

      {/* Event Card */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          {/* Event Info */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#2F9CC5]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Calendar size={24} className="text-[#2F9CC5]" />
            </div>
            <div>
              <h2 className="text-[#58595B] mb-1">{formatDate(event.date)}</h2>
              <div className="flex items-center gap-2 text-[#58595B]/70">
                <MapPin size={16} />
                <span>{event.location}</span>
              </div>
            </div>
          </div>

          {/* Toggles and Actions */}
          <div className="flex items-center gap-4">
            {/* Event Active Toggle */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#58595B]">Event Active</span>
              <button
                onClick={() => setEventActive(!eventActive)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  eventActive ? 'bg-[#8CC63F]' : 'bg-[#58595B]/30'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    eventActive ? 'translate-x-6' : 'translate-x-0'
                  }`}
                ></span>
              </button>
            </div>

            {/* Same-Day Physicals Toggle */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#58595B]">Same-Day Physicals</span>
              <button
                onClick={() => setSameDayPhysicals(!sameDayPhysicals)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  sameDayPhysicals ? 'bg-[#8CC63F]' : 'bg-[#58595B]/30'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    sameDayPhysicals ? 'translate-x-6' : 'translate-x-0'
                  }`}
                ></span>
              </button>
            </div>

            {/* Edit Capacity Button */}
            <button
              onClick={() => setIsEditCapacityModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 border border-[#58595B] text-[#58595B] rounded-lg hover:bg-[#F5F5F5] transition-colors"
            >
              <Edit2 size={16} />
              <span className="text-sm">Edit Capacity</span>
            </button>

            {/* Delete Button */}
            <button
              onClick={() => console.log('Delete event')}
              className="p-2 text-[#F05A28] hover:bg-[#F05A28]/10 rounded-lg transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        {/* Slot Capacity Section */}
        <div className="mb-6">
          <h3 className="text-xs font-medium text-[#58595B]/60 uppercase tracking-wider mb-4">
            Slot Capacity
          </h3>
          <div className="grid grid-cols-4 gap-6">
            {timeSlots.map((slot) => (
              <div key={slot.time}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#58595B] font-medium">{slot.time}</span>
                  <span className="text-sm text-[#58595B]">
                    <span
                      className="font-medium"
                      style={{ color: getProgressColor(slot.booked, slot.capacity) }}
                    >
                      {slot.booked}
                    </span>
                    /{slot.capacity}
                  </span>
                </div>
                <div className="h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(slot.booked / slot.capacity) * 100}%`,
                      backgroundColor: getProgressColor(slot.booked, slot.capacity),
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Same-Day Physical Capacity Section */}
        {sameDayPhysicals && (
          <div className="pt-6 border-t border-[rgba(88,89,91,0.1)]">
            <h3 className="text-xs font-medium text-[#2F9CC5] uppercase tracking-wider mb-4">
              Same-Day Physical Capacity (Override Active)
            </h3>
            <div className="grid grid-cols-4 gap-6">
              {sameDaySlots.map((slot) => (
                <div key={slot.time} className="bg-[#2F9CC5]/5 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#58595B] font-medium">{slot.time}</span>
                    <span className="text-sm text-[#58595B]">
                      {slot.booked}/{slot.capacity}
                    </span>
                  </div>
                  <div className="h-2 bg-white rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2F9CC5] rounded-full transition-all"
                      style={{
                        width: `${(slot.booked / slot.capacity) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}