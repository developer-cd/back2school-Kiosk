import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { DataTable } from '../components/DataTable';
import { CustomSelect } from '../components/CustomSelect';
import { Checkbox } from '../components/Checkbox';
import { Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router';

interface Event {
  id: string;
  name: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'Active' | 'Inactive';
}

interface TimeSlotCapacity {
  time: string;
  capacity: number;
  booked: number;
  enabled: boolean;
}

interface SameDaySlot {
  time: string;
  capacity: number;
  booked: number;
}

// Mock locations data
const locationOptions = [
  { value: 'LOC001', label: 'Lincoln Elementary School' },
  { value: 'LOC002', label: 'Washington Middle School' },
  { value: 'LOC003', label: 'East Side Health Center' },
  { value: 'LOC004', label: 'Community Recreation Center' },
];

// Mock data
const mockEvents: Event[] = [
  {
    id: 'EVT001',
    name: 'Back to School Health Screening 2026',
    location: 'Lincoln Elementary School',
    date: '2026-08-15',
    startTime: '08:00',
    endTime: '16:00',
    status: 'Active',
  },
  {
    id: 'EVT002',
    name: 'Fall Wellness Check',
    location: 'Washington Middle School',
    date: '2026-09-10',
    startTime: '09:00',
    endTime: '15:00',
    status: 'Active',
  },
  {
    id: 'EVT003',
    name: 'Community Health Day',
    location: 'Community Recreation Center',
    date: '2026-07-20',
    startTime: '10:00',
    endTime: '14:00',
    status: 'Inactive',
  },
];

const tableColumns = [
  { key: 'name', label: 'Event Name' },
  { key: 'location', label: 'Location' },
  { key: 'date', label: 'Date', width: '140px' },
  { key: 'status', label: 'Status', width: '120px' },
];

export default function Events() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    location: '',
    date: '',
  });

  // Time slot capacities
  const [timeSlotCapacities, setTimeSlotCapacities] = useState<TimeSlotCapacity[]>([
    { time: '9AM', capacity: 25, booked: 0, enabled: true },
    { time: '10AM', capacity: 25, booked: 0, enabled: true },
    { time: '11AM', capacity: 25, booked: 0, enabled: true },
    { time: '12PM', capacity: 25, booked: 0, enabled: true },
  ]);

  // Same-day physical slots
  const [sameDaySlots, setSameDaySlots] = useState<SameDaySlot[]>([
    { time: '9AM', capacity: 5, booked: 0 },
    { time: '10AM', capacity: 5, booked: 0 },
    { time: '11AM', capacity: 5, booked: 0 },
    { time: '12PM', capacity: 5, booked: 0 },
  ]);

  // Same-day physicals checkbox
  const [enableSameDayPhysicals, setEnableSameDayPhysicals] = useState(false);

  const handleCreateEvent = () => {
    setFormData({
      location: '',
      date: '',
    });
    setTimeSlotCapacities([
      { time: '9AM', capacity: 25, booked: 0, enabled: true },
      { time: '10AM', capacity: 25, booked: 0, enabled: true },
      { time: '11AM', capacity: 25, booked: 0, enabled: true },
      { time: '12PM', capacity: 25, booked: 0, enabled: true },
    ]);
    setSameDaySlots([
      { time: '9AM', capacity: 5, booked: 0 },
      { time: '10AM', capacity: 5, booked: 0 },
      { time: '11AM', capacity: 5, booked: 0 },
      { time: '12PM', capacity: 5, booked: 0 },
    ]);
    setEnableSameDayPhysicals(false);
    setIsCreateModalOpen(true);
  };

  const handleEditEvent = (event: Event) => {
    setSelectedEvent(event);
    
    // Find the location ID from the location name
    const locationOption = locationOptions.find(
      (loc) => loc.label === event.location
    );
    
    setFormData({
      location: locationOption?.value || '',
      date: event.date,
    });
    setIsEditModalOpen(true);
  };

  const handleViewDetails = (event: Event) => {
    navigate(`/admin/events/${event.id}`, { state: { event } });
  };

  const handleSaveEvent = () => {
    const selectedLocation = locationOptions.find(
      (loc) => loc.value === formData.location
    );

    const newEvent: Event = {
      id: `EVT${String(events.length + 1).padStart(3, '0')}`,
      name: `Event at ${selectedLocation?.label || 'Unknown'}`,
      location: selectedLocation?.label || '',
      date: formData.date,
      startTime: '08:00',
      endTime: '16:00',
      status: 'Active',
    };

    setEvents([...events, newEvent]);
    setIsCreateModalOpen(false);
  };

  const handleUpdateEvent = () => {
    if (!selectedEvent) return;

    const selectedLocation = locationOptions.find(
      (loc) => loc.value === formData.location
    );

    setEvents(
      events.map((evt) =>
        evt.id === selectedEvent.id
          ? {
              ...evt,
              location: selectedLocation?.label || formData.location,
              date: formData.date,
            }
          : evt
      )
    );

    setIsEditModalOpen(false);
    setSelectedEvent(null);
  };

  const handleSlotCapacityChange = (index: number, value: number) => {
    const newCapacities = [...timeSlotCapacities];
    newCapacities[index].capacity = value;
    setTimeSlotCapacities(newCapacities);
  };

  const handleSlotEnabledChange = (index: number, enabled: boolean) => {
    const newCapacities = [...timeSlotCapacities];
    newCapacities[index].enabled = enabled;
    setTimeSlotCapacities(newCapacities);
  };

  const handleSameDaySlotCapacityChange = (index: number, value: number) => {
    const newSlots = [...sameDaySlots];
    newSlots[index].capacity = value;
    setSameDaySlots(newSlots);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Format data for display
  const displayEvents = events.map((event) => ({
    ...event,
    date: formatDate(event.date),
  }));

  return (
    <DashboardLayout title="Events">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[#58595B] mb-1">Manage Events</h2>
          <p className="text-sm text-[#58595B]/70">
            Create and manage back-to-school clinic events
          </p>
        </div>
        <button
          onClick={handleCreateEvent}
          className="flex items-center gap-2 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
        >
          <Plus size={20} />
          <span>Create Event</span>
        </button>
      </div>

      {events.length > 0 ? (
        <DataTable
          columns={tableColumns}
          data={events}
          onView={(row) => {
            const originalEvent = events.find((e) => e.id === row.id);
            if (originalEvent) handleViewDetails(originalEvent);
          }}
        />
      ) : (
        <div className="bg-white rounded-xl border border-[rgba(88,89,91,0.2)] p-16 text-center">
          <p className="text-[#58595B]/70 mb-6">No events created yet</p>
          <button
            onClick={handleCreateEvent}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
          >
            <Plus size={20} />
            <span>Create Event</span>
          </button>
        </div>
      )}

      {/* Create Event Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-between">
              <h2 className="text-[#58595B]">Create New Event</h2>
              <button
                onClick={() => setIsCreateModalOpen(false)}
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
                  <CustomSelect
                    options={locationOptions}
                    value={formData.location}
                    onChange={(value) => setFormData({ ...formData, location: value })}
                    placeholder="Select an option"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#58595B] mb-2">Event Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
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
                {timeSlotCapacities.map((slot, index) => (
                  <div key={slot.time} className="space-y-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#58595B] font-medium">{slot.time}</span>
                      <label className="flex items-center gap-2 ml-auto">
                        <input
                          type="checkbox"
                          checked={slot.enabled}
                          onChange={(e) => handleSlotEnabledChange(index, e.target.checked)}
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
                      onChange={(e) => handleSlotCapacityChange(index, parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5]"
                    />
                  </div>
                ))}
              </div>

              {/* Same-Day Physical Capacities */}
              {enableSameDayPhysicals && (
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
                          onChange={(e) => handleSameDaySlotCapacityChange(index, parseInt(e.target.value) || 0)}
                          className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Enable Same-Day Physicals */}
              <div className="flex items-center gap-3 pt-4">
                <Checkbox
                  checked={enableSameDayPhysicals}
                  onChange={setEnableSameDayPhysicals}
                  label="Enable Same-Day Physicals"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white border-t border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="px-6 py-2 text-[#58595B] hover:bg-[#F5F5F5] transition-colors rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEvent}
                className="px-6 py-2 bg-[#2F9CC5] text-white rounded hover:bg-[#1F6FA9] transition-colors"
              >
                Create Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Event Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-between">
              <h2 className="text-[#58595B]">Edit Event Details & Capacities</h2>
              <button
                onClick={() => setIsEditModalOpen(false)}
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
                  <CustomSelect
                    options={locationOptions}
                    value={formData.location}
                    onChange={(value) => setFormData({ ...formData, location: value })}
                    placeholder="Select an option"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#58595B] mb-2">Event Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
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
                {timeSlotCapacities.map((slot, index) => (
                  <div key={slot.time} className="space-y-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#58595B] font-medium">{slot.time}</span>
                      <label className="flex items-center gap-2 ml-auto">
                        <input
                          type="checkbox"
                          checked={slot.enabled}
                          onChange={(e) => handleSlotEnabledChange(index, e.target.checked)}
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
                      onChange={(e) => handleSlotCapacityChange(index, parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5]"
                    />
                  </div>
                ))}
              </div>

              {/* Same-Day Physical Capacities */}
              {enableSameDayPhysicals && (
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
                          onChange={(e) => handleSameDaySlotCapacityChange(index, parseInt(e.target.value) || 0)}
                          className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Enable Same-Day Physicals */}
              <div className="flex items-center gap-3 pt-4">
                <Checkbox
                  checked={enableSameDayPhysicals}
                  onChange={setEnableSameDayPhysicals}
                  label="Enable Same-Day Physicals"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white border-t border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-6 py-2 text-[#58595B] hover:bg-[#F5F5F5] transition-colors rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateEvent}
                className="px-6 py-2 bg-[#2F9CC5] text-white rounded hover:bg-[#1F6FA9] transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}