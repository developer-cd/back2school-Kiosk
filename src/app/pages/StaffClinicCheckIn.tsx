import React, { useState } from 'react';
import { StaffDashboardLayout } from '../components/StaffDashboardLayout';
import { Modal } from '../components/Modal';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { Search, Edit2, CheckCircle } from 'lucide-react';

interface Patient {
  id: string;
  patientName: string;
  confirmationNumber: string;
  time: string;
  service: string;
  childArmband: string;
  parentArmband: string;
  status: 'Pending' | 'Checked In' | 'Completed';
}

const mockPatients: Patient[] = [
  {
    id: 'P-001',
    patientName: 'Emma Williams',
    confirmationNumber: 'RG-2401',
    time: '9:00 AM',
    service: 'Physical Exam',
    childArmband: 'Purple',
    parentArmband: 'Blue',
    status: 'Pending',
  },
  {
    id: 'P-002',
    patientName: 'Noah Johnson',
    confirmationNumber: 'RG-2402',
    time: '9:30 AM',
    service: 'Dental Screening',
    childArmband: 'None',
    parentArmband: 'Green',
    status: 'Checked In',
  },
  {
    id: 'P-003',
    patientName: 'Olivia Brown',
    confirmationNumber: 'RG-2403',
    time: '10:00 AM',
    service: 'Vision Screening',
    childArmband: 'Purple',
    parentArmband: 'Red',
    status: 'Pending',
  },
  {
    id: 'P-004',
    patientName: 'Liam Davis',
    confirmationNumber: 'RG-2404',
    time: '10:30 AM',
    service: 'Full Service',
    childArmband: 'None',
    parentArmband: 'Yellow',
    status: 'Completed',
  },
  {
    id: 'P-005',
    patientName: 'Sophia Garcia',
    confirmationNumber: 'RG-2405',
    time: '11:00 AM',
    service: 'Physical Exam',
    childArmband: 'Purple',
    parentArmband: 'Orange',
    status: 'Pending',
  },
];

const armbandColors = [
  { value: 'Purple', label: 'Purple' },
  { value: 'None', label: 'None' },
];

const parentArmbandColors = [
  { value: 'Blue', label: 'Blue' },
  { value: 'Green', label: 'Green' },
  { value: 'Red', label: 'Red' },
  { value: 'Yellow', label: 'Yellow' },
  { value: 'Orange', label: 'Orange' },
];

export default function StaffCheckIn() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [searchQuery, setSearchQuery] = useState('');
  const [isChildArmbandModalOpen, setIsChildArmbandModalOpen] = useState(false);
  const [isParentArmbandModalOpen, setIsParentArmbandModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedChildArmband, setSelectedChildArmband] = useState('');
  const [selectedParentArmband, setSelectedParentArmband] = useState('');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleEditChildArmband = (patient: Patient) => {
    setSelectedPatient(patient);
    setSelectedChildArmband(patient.childArmband);
    setIsChildArmbandModalOpen(true);
  };

  const handleEditParentArmband = (patient: Patient) => {
    setSelectedPatient(patient);
    setSelectedParentArmband(patient.parentArmband);
    setIsParentArmbandModalOpen(true);
  };

  const handleSaveChildArmband = () => {
    if (!selectedPatient) return;

    setPatients((prev) =>
      prev.map((p) =>
        p.id === selectedPatient.id ? { ...p, childArmband: selectedChildArmband } : p
      )
    );

    setSuccessMessage('Child armband updated successfully.');
    setIsChildArmbandModalOpen(false);
    setSelectedPatient(null);

    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

  const handleSaveParentArmband = () => {
    if (!selectedPatient) return;

    setPatients((prev) =>
      prev.map((p) =>
        p.id === selectedPatient.id ? { ...p, parentArmband: selectedParentArmband } : p
      )
    );

    setSuccessMessage('Parent armband updated successfully.');
    setIsParentArmbandModalOpen(false);
    setSelectedPatient(null);

    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

  const handleCheckIn = (patient: Patient) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === patient.id ? { ...p, status: 'Checked In' as const } : p))
    );
  };

  const filteredPatients = searchQuery.trim()
    ? patients.filter(
        (p) =>
          p.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.confirmationNumber.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : patients;

  const getStatusColor = (status: Patient['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-[#F05A28]/10 text-[#F05A28]';
      case 'Checked In':
        return 'bg-[#2F9CC5]/10 text-[#2F9CC5]';
      case 'Completed':
        return 'bg-[#8CC63F]/10 text-[#8CC63F]';
      default:
        return 'bg-[#F5F5F5] text-[#58595B]';
    }
  };

  return (
    <StaffDashboardLayout title="Clinic Check-In">
      {/* Success Toast */}
      {successMessage && (
        <div className="fixed top-24 right-6 z-50 bg-[#8CC63F] text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in">
          <CheckCircle size={20} />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Subtitle */}
      <div className="mb-6">
        <p className="text-sm text-[#58595B]/70">Search by patient name or appointment ID.</p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#58595B]/40"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patients..."
            className="w-full pl-10 pr-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
          />
        </div>
      </div>

      {/* Check-In Table */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F5F5]">
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Patient</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Conf #</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Time</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Service</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Child Armband</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Parent Armband</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Status</th>
                <th className="text-left px-6 py-3 text-sm text-[#58595B]">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient, index) => (
                <tr
                  key={patient.id}
                  className={`${
                    index !== filteredPatients.length - 1
                      ? 'border-b border-[rgba(88,89,91,0.1)]'
                      : ''
                  } hover:bg-[#F5F5F5]/50 transition-colors`}
                >
                  <td className="px-6 py-4 text-[#58595B]">{patient.patientName}</td>
                  <td className="px-6 py-4 text-[#58595B]">{patient.confirmationNumber}</td>
                  <td className="px-6 py-4 text-[#58595B]">{patient.time}</td>
                  <td className="px-6 py-4 text-[#58595B]">{patient.service}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[#58595B]">{patient.childArmband}</span>
                      <button
                        onClick={() => handleEditChildArmband(patient)}
                        className="p-1 text-[#2F9CC5] hover:bg-[#2F9CC5]/10 rounded transition-all"
                        title="Edit Child Armband"
                      >
                        <Edit2 size={14} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[#58595B]">{patient.parentArmband}</span>
                      <button
                        onClick={() => handleEditParentArmband(patient)}
                        className="p-1 text-[#2F9CC5] hover:bg-[#2F9CC5]/10 rounded transition-all"
                        title="Edit Parent Armband"
                      >
                        <Edit2 size={14} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm ${getStatusColor(
                        patient.status
                      )}`}
                    >
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {patient.status === 'Pending' ? (
                      <Button onClick={() => handleCheckIn(patient)} className="py-2 px-4">
                        Check In
                      </Button>
                    ) : (
                      <span className="text-sm text-[#58595B]/50">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Child Armband Modal */}
      {selectedPatient && (
        <Modal
          isOpen={isChildArmbandModalOpen}
          onClose={() => setIsChildArmbandModalOpen(false)}
          title="Edit Child Armband"
        >
          <div className="space-y-6 min-h-[200px]">
            <div className="pb-8">
              <label className="block text-[#58595B] mb-2">Select Child Armband Color</label>
              <CustomSelect
                options={armbandColors}
                value={selectedChildArmband}
                onChange={setSelectedChildArmband}
                placeholder="Select color"
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleSaveChildArmband} className="flex-1">
                Save Changes
              </Button>
              <Button
                onClick={() => setIsChildArmbandModalOpen(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Edit Parent Armband Modal */}
      {selectedPatient && (
        <Modal
          isOpen={isParentArmbandModalOpen}
          onClose={() => setIsParentArmbandModalOpen(false)}
          title="Edit Parent Armband"
        >
          <div className="space-y-6 min-h-[250px]">
            <div className="pb-20">
              <label className="block text-[#58595B] mb-2">Select Parent Armband Color</label>
              <CustomSelect
                options={parentArmbandColors}
                value={selectedParentArmband}
                onChange={setSelectedParentArmband}
                placeholder="Select color"
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleSaveParentArmband} className="flex-1">
                Save Changes
              </Button>
              <Button
                onClick={() => setIsParentArmbandModalOpen(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </StaffDashboardLayout>
  );
}