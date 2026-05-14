import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { DashboardLayout } from '../components/DashboardLayout';
import { CustomSelect } from '../components/CustomSelect';
import { Search, X } from 'lucide-react';

// Mock data for appointments
const mockAppointments = [
  {
    id: 'APT-001',
    parentName: 'Johnny Doe',
    status: 'CHECKED IN',
    confirmationNumber: 'B2S-A1B2C3',
    date: '11 July 2026',
    time: '9AM',
    location: 'North Tampa – Pizzo K-8 School',
    appointmentType: 'Immunization Records Transfer Only',
  },
  {
    id: 'APT-002',
    parentName: 'Sarah Johnson',
    status: 'CONFIRMED',
    confirmationNumber: 'B2S-A1B2C4',
    date: '15 July 2026',
    time: '10AM',
    location: 'Lincoln Elementary School',
    appointmentType: 'Physical Examination',
  },
  {
    id: 'APT-003',
    parentName: 'Carlos Martinez',
    status: 'PENDING',
    confirmationNumber: 'B2S-A1B2C5',
    date: '18 July 2026',
    time: '2PM',
    location: 'Washington Middle School',
    appointmentType: 'Vision and Dental Screening',
  },
  {
    id: 'APT-004',
    parentName: 'Michael Davis',
    status: 'CHECKED IN',
    confirmationNumber: 'B2S-A1B2C6',
    date: '20 July 2026',
    time: '11:30AM',
    location: 'East Side Health Center',
    appointmentType: 'Immunization Update',
  },
];

export default function FindRegistration() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState<any[]>(mockAppointments);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [editFormData, setEditFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    school: '',
    zipCode: '',
    gradeLevel: '',
    location: '',
    date: '',
    timeSlot: '',
  });

  // Apply search filter
  useEffect(() => {
    const filtered = mockAppointments.filter((apt) => {
      const matchesQuery =
        searchQuery === '' ||
        apt.parentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.confirmationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.appointmentType.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesQuery;
    });

    setFilteredResults(filtered);
  }, [searchQuery]);

  const handleOpenAppointment = (item: any) => {
    navigate('/admin/appointment-detail', { state: { appointment: item } });
  };

  const handleEditAppointment = (item: any) => {
    setSelectedAppointment(item);
    setEditFormData({
      firstName: item.parentName.split(' ')[0],
      lastName: item.parentName.split(' ')[1],
      dateOfBirth: '',
      school: '',
      zipCode: '',
      gradeLevel: '',
      location: item.location,
      date: item.date,
      timeSlot: item.time,
    });
    setIsEditModalOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case 'CHECKED IN':
        return 'bg-[#8CC63F] text-white';
      case 'CONFIRMED':
        return 'bg-[#2F9CC5] text-white';
      case 'PENDING':
        return 'bg-[#F05A28] text-white';
      default:
        return 'bg-[#58595B] text-white';
    }
  };

  return (
    <DashboardLayout title="Appointments">
      {/* Edit Appointment Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-between">
              <h2 className="text-[#58595B]">Edit Appointment</h2>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-[#58595B] hover:text-[#F05A28] transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-8">
              {/* Child Details Section */}
              <div>
                <h3 className="text-[#58595B] mb-6">Child Details</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[#58595B] mb-2">
                      First Name <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="text"
                      value={editFormData.firstName}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, firstName: e.target.value })
                      }
                      placeholder="Johnny"
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2">
                      Last Name <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="text"
                      value={editFormData.lastName}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, lastName: e.target.value })
                      }
                      placeholder="Doe"
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2">
                      Date of Birth <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="date"
                      value={editFormData.dateOfBirth}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, dateOfBirth: e.target.value })
                      }
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2">School (Optional)</label>
                    <input
                      type="text"
                      value={editFormData.school}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, school: e.target.value })
                      }
                      placeholder="Tampa Elementary"
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2">Zip Code</label>
                    <input
                      type="text"
                      value={editFormData.zipCode}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, zipCode: e.target.value })
                      }
                      placeholder="33602"
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2">Grade Level Entering</label>
                    <CustomSelect
                      options={[
                        { value: '', label: 'Select' },
                        { value: 'pre-k', label: 'Pre-K' },
                        { value: 'kindergarten', label: 'Kindergarten' },
                        { value: '1st', label: '1st Grade' },
                        { value: '2nd', label: '2nd Grade' },
                        { value: '3rd', label: '3rd Grade' },
                        { value: '4th', label: '4th Grade' },
                        { value: '5th', label: '5th Grade' },
                        { value: '6th', label: '6th Grade' },
                        { value: '7th', label: '7th Grade' },
                        { value: '8th', label: '8th Grade' },
                        { value: '9th', label: '9th Grade' },
                        { value: '10th', label: '10th Grade' },
                        { value: '11th', label: '11th Grade' },
                        { value: '12th', label: '12th Grade' },
                      ]}
                      value={editFormData.gradeLevel}
                      onChange={(value) =>
                        setEditFormData({ ...editFormData, gradeLevel: value })
                      }
                      placeholder="Select grade level"
                    />
                  </div>
                </div>
              </div>

              {/* Appointment Details Section */}
              <div>
                <h3 className="text-[#58595B] mb-6">Appointment Details</h3>
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-[#58595B] mb-2">Location</label>
                    <CustomSelect
                      options={[
                        { value: 'north-tampa', label: 'North Tampa – Pizzo K-8 School' },
                        { value: 'lincoln', label: 'Lincoln Elementary School' },
                        { value: 'washington', label: 'Washington Middle School' },
                      ]}
                      value="north-tampa"
                      onChange={(value) =>
                        setEditFormData({ ...editFormData, location: value })
                      }
                      placeholder="Select location"
                    />
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2">Date (Event)</label>
                    <CustomSelect
                      options={[
                        { value: '2026-07-11', label: '2026-07-11' },
                        { value: '2026-07-12', label: '2026-07-12' },
                        { value: '2026-07-13', label: '2026-07-13' },
                      ]}
                      value="2026-07-11"
                      onChange={(value) => setEditFormData({ ...editFormData, date: value })}
                      placeholder="Select date"
                    />
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2">Time Slot</label>
                    <CustomSelect
                      options={[
                        { value: '9am', label: '9AM' },
                        { value: '10am', label: '10AM' },
                        { value: '11am', label: '11AM' },
                        { value: '12pm', label: '12PM' },
                      ]}
                      value="9am"
                      onChange={(value) =>
                        setEditFormData({ ...editFormData, timeSlot: value })
                      }
                      placeholder="Select time"
                    />
                  </div>
                </div>

                {/* Selected Summary */}
                <p className="text-[#58595B] text-sm">
                  Selected:{' '}
                  <span className="font-medium">
                    North Tampa – Pizzo K-8 School
                  </span>{' '}
                  on <span className="font-medium">2026-07-11</span> at{' '}
                  <span className="font-medium">9AM</span>
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white border-t border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-end gap-4">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-8 py-3 border-2 border-[#58595B] text-[#58595B] rounded-lg hover:bg-[#F5F5F5] transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Save changes logic
                  setIsEditModalOpen(false);
                }}
                className="px-8 py-3 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors font-medium"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#58595B]/50"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by name, confirmation number, location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-[rgba(88,89,91,0.2)] rounded-lg focus:outline-none focus:border-[#2F9CC5] transition-colors text-[#58595B]"
          />
        </div>
      </div>

      {/* Appointments List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#58595B]">All Appointments ({filteredResults.length})</h2>
        </div>
        {filteredResults.length > 0 ? (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F5F5F5] border-b border-[rgba(88,89,91,0.2)]">
                  <tr>
                    <th className="text-left px-6 py-4 text-[#58595B] font-medium">
                      Appointment Details
                    </th>
                    <th className="text-right px-6 py-4 text-[#58595B] font-medium w-[280px]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResults.map((appointment, index) => (
                    <tr
                      key={appointment.id}
                      className={`border-b border-[rgba(88,89,91,0.2)] hover:bg-[#F5F5F5] transition-colors ${
                        index === filteredResults.length - 1 ? 'border-b-0' : ''
                      }`}
                    >
                      <td className="px-6 py-6">
                        <div className="space-y-2">
                          {/* Name and Status */}
                          <div className="flex items-center gap-3">
                            <span className="text-[#1F6FA9] font-medium text-lg">
                              {appointment.parentName}
                            </span>
                            <span
                              className={`px-3 py-1 rounded text-xs font-medium ${getStatusColor(
                                appointment.status
                              )}`}
                            >
                              {appointment.status}
                            </span>
                          </div>

                          {/* Confirmation Number */}
                          <div className="text-[#58595B] text-sm">
                            <span className="font-medium">Conf #:</span> {appointment.confirmationNumber}
                          </div>

                          {/* Date, Time, Location */}
                          <div className="text-[#58595B] text-sm">
                            {appointment.date} at {appointment.time} • {appointment.location}
                          </div>

                          {/* Appointment Type */}
                          <div className="text-[#58595B]/70 text-sm italic">
                            {appointment.appointmentType}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="flex items-center justify-end gap-3">
                          <button
                            onClick={() => handleOpenAppointment(appointment)}
                            className="px-4 py-2 border border-[#58595B] text-[#58595B] rounded-lg hover:bg-[#58595B] hover:text-white transition-colors text-sm font-medium"
                          >
                            Open Appointment →
                          </button>
                          <button
                            onClick={() => handleEditAppointment(appointment)}
                            className="px-6 py-2 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors text-sm font-medium"
                          >
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-12 text-center">
            <p className="text-[#58595B]/70">
              No appointments found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}