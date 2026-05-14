import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { DashboardLayout } from '../components/DashboardLayout';
import { KPICard } from '../components/KPICard';
import { DataTable } from '../components/DataTable';
import { CustomSelect } from '../components/CustomSelect';
import { Bell, Mail, X } from 'lucide-react';

// Mock data
const kpiData = [
  { title: 'Total Registrations', value: 1247, color: '#1F6FA9' },
  { title: 'Checked-In Today', value: 89, color: '#8CC63F' },
  { title: 'Pending Check-Ins', value: 23, color: '#F05A28' },
  { title: 'Active Events', value: 12, color: '#2F9CC5' },
];

// Incomplete registrations - parents who signed up but haven't completed child registration
const incompleteParents = [
  {
    id: '1',
    name: 'Maria Garcia',
    email: 'maria.garcia@email.com',
    timeAgo: '47 min ago',
  },
  {
    id: '2',
    name: 'David Thompson',
    email: 'david.t@email.com',
    timeAgo: '32 min ago',
  },
  {
    id: '3',
    name: 'Lisa Chen',
    email: 'lisa.chen@email.com',
    timeAgo: '58 min ago',
  },
];

const recentRegistrations = [
  {
    childName: 'Sophia Brown',
    event: 'Back2School Clinic - Spring',
    date: 'Apr 4, 2026',
    status: 'Complete',
  },
  {
    childName: 'Mason Taylor',
    event: 'Back2School Clinic - Spring',
    date: 'Apr 4, 2026',
    status: 'Checked In',
  },
  {
    childName: 'Isabella Thomas',
    event: 'Health Screening - District 5',
    date: 'Apr 3, 2026',
    status: 'Pending',
  },
  {
    childName: 'Ethan Moore',
    event: 'Back2School Clinic - Spring',
    date: 'Apr 3, 2026',
    status: 'Complete',
  },
  {
    childName: 'Mia Jackson',
    event: 'Immunization Clinic - East',
    date: 'Apr 3, 2026',
    status: 'Checked In',
  },
];

const incompleteColumns = [
  { key: 'name', label: 'Parent Name', width: '30%' },
  { key: 'email', label: 'Email', width: '40%' },
  { key: 'timeAgo', label: 'Last Updated', width: '30%' },
];

const recentColumns = [
  { key: 'childName', label: 'Child Name', width: '25%' },
  { key: 'event', label: 'Event', width: '30%' },
  { key: 'date', label: 'Date', width: '15%' },
  { key: 'status', label: 'Status', width: '20%' },
];

const statusOptions = [
  { value: 'Complete', label: 'Complete' },
  { value: 'Checked In', label: 'Checked In' },
  { value: 'Pending', label: 'Pending' },
];

const eventOptions = [
  { value: 'Back2School Clinic - Spring', label: 'Back2School Clinic - Spring' },
  { value: 'Health Screening - District 5', label: 'Health Screening - District 5' },
  { value: 'Immunization Clinic - East', label: 'Immunization Clinic - East' },
  { value: 'Fall Wellness Check', label: 'Fall Wellness Check' },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingRegistration, setEditingRegistration] = useState<any>(null);
  const [editFormData, setEditFormData] = useState({
    childName: '',
    event: '',
    date: '',
    status: '',
  });

  const handleView = (item: any) => {
    // Navigate to the registration details page
    navigate('/admin/registration-detail', { state: { registration: item } });
  };

  const handleEdit = (item: any) => {
    setEditingRegistration(item);
    setEditFormData({
      childName: item.childName,
      event: item.event,
      date: item.date,
      status: item.status,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    console.log('Saving edited registration:', editFormData);
    // Here you would update the registration data
    setIsEditModalOpen(false);
    setEditingRegistration(null);
  };

  const handleSendReminder = (item: any) => {
    console.log('Send reminder to:', item);
    // Handle send reminder logic here
  };

  return (
    <DashboardLayout title="Dashboard">
      {/* Edit Registration Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-between">
              <h2 className="text-[#58595B]">Edit Registration</h2>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-[#58595B] hover:text-[#F05A28] transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-[#58595B] mb-2">
                  Child Name <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={editFormData.childName}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, childName: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  Event <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={eventOptions}
                  value={editFormData.event}
                  onChange={(value) => setEditFormData({ ...editFormData, event: value })}
                  placeholder="Select event"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  Date <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={editFormData.date}
                  onChange={(e) => setEditFormData({ ...editFormData, date: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                  placeholder="MMM DD, YYYY"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  Status <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={statusOptions}
                  value={editFormData.status}
                  onChange={(value) => setEditFormData({ ...editFormData, status: value })}
                  placeholder="Select status"
                />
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
                onClick={handleSaveEdit}
                className="px-8 py-3 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors font-medium"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} title={kpi.title} value={kpi.value} color={kpi.color} />
        ))}
      </div>

      {/* Incomplete Registrations */}
      <div className="mb-8">
        <div className="bg-white border border-[rgba(88,89,91,0.2)] rounded-lg p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#F05A28]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Bell size={20} className="text-[#F05A28]" />
              </div>
              <div>
                <h3 className="text-[#58595B] font-medium mb-1">Incomplete Registrations</h3>
                <p className="text-sm text-[#58595B]/70">
                  Parents who signed up but haven't completed child registration
                </p>
              </div>
            </div>
            <span className="px-3 py-1 bg-[#F05A28] text-white text-sm rounded-full">
              {incompleteParents.length} pending
            </span>
          </div>

          {/* List */}
          <div className="space-y-3">
            {incompleteParents.map((parent) => (
              <div
                key={parent.id}
                className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg border border-[rgba(88,89,91,0.1)]"
              >
                <div>
                  <h4 className="text-[#58595B] font-medium mb-1">{parent.name}</h4>
                  <p className="text-sm text-[#58595B]/60">{parent.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-[#F05A28] font-medium">{parent.timeAgo}</span>
                  <button
                    onClick={() => handleSendReminder(parent)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
                  >
                    <Mail size={16} />
                    <span className="text-sm">Send Reminder</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Registrations */}
      <div>
        <h2 className="mb-4 text-[#58595B]">Recent Registrations</h2>
        <DataTable
          columns={recentColumns}
          data={recentRegistrations}
          onView={handleView}
          onEdit={handleEdit}
        />
      </div>
    </DashboardLayout>
  );
}