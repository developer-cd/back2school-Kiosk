import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { DashboardLayout } from '../components/DashboardLayout';
import { ArrowLeft, User, Mail, Phone, MapPin, Activity, Users, Edit, Eye, Send, X } from 'lucide-react';

interface Parent {
  id: string;
  name: string;
  email: string;
  phone: string;
  numberOfChildren: number;
  status: 'Active' | 'Inactive';
  lastActivity: string;
  address?: string;
}

interface Child {
  id: string;
  name: string;
  dateOfBirth: string;
  registrationStatus: 'Registered' | 'Pending' | 'Completed';
  registrations: Registration[];
}

interface Registration {
  id: string;
  eventName: string;
  eventDate: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  checkInStatus: 'Checked In' | 'Not Checked In' | 'N/A';
}

// Mock children data
const mockChildren: Record<string, Child[]> = {
  PAR001: [
    {
      id: 'CHD001',
      name: 'Emma Williams',
      dateOfBirth: '2015-06-12',
      registrationStatus: 'Registered',
      registrations: [
        {
          id: 'REG001',
          eventName: 'Back to School Health Screening 2026',
          eventDate: '2026-08-15',
          status: 'Completed',
          checkInStatus: 'Checked In',
        },
        {
          id: 'REG002',
          eventName: 'Fall Wellness Check',
          eventDate: '2026-09-10',
          status: 'Scheduled',
          checkInStatus: 'N/A',
        },
      ],
    },
    {
      id: 'CHD002',
      name: 'Oliver Williams',
      dateOfBirth: '2018-03-22',
      registrationStatus: 'Registered',
      registrations: [
        {
          id: 'REG003',
          eventName: 'Back to School Health Screening 2026',
          eventDate: '2026-08-15',
          status: 'Completed',
          checkInStatus: 'Checked In',
        },
      ],
    },
  ],
  PAR002: [
    {
      id: 'CHD003',
      name: 'Noah Johnson',
      dateOfBirth: '2016-09-05',
      registrationStatus: 'Registered',
      registrations: [
        {
          id: 'REG004',
          eventName: 'Fall Wellness Check',
          eventDate: '2026-09-10',
          status: 'Scheduled',
          checkInStatus: 'N/A',
        },
      ],
    },
  ],
  PAR003: [
    {
      id: 'CHD004',
      name: 'Olivia Brown',
      dateOfBirth: '2014-11-18',
      registrationStatus: 'Completed',
      registrations: [
        {
          id: 'REG005',
          eventName: 'Back to School Health Screening 2026',
          eventDate: '2026-08-15',
          status: 'Completed',
          checkInStatus: 'Checked In',
        },
      ],
    },
    {
      id: 'CHD005',
      name: 'Sophia Brown',
      dateOfBirth: '2017-04-08',
      registrationStatus: 'Registered',
      registrations: [],
    },
    {
      id: 'CHD006',
      name: 'Mason Brown',
      dateOfBirth: '2019-07-25',
      registrationStatus: 'Pending',
      registrations: [],
    },
  ],
};

export default function ParentDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const parent: Parent | undefined = location.state?.parent;

  const [selectedChild, setSelectedChild] = useState<Child | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({
    name: parent?.name || '',
    email: parent?.email || '',
    phone: parent?.phone || '',
  });

  if (!parent) {
    return (
      <DashboardLayout title="Parent Details">
        <div className="text-center py-16">
          <p className="text-[#58595B]/70">Parent not found</p>
          <button
            onClick={() => navigate('/admin/parent-management')}
            className="mt-4 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
          >
            Back to Parent Management
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const children = mockChildren[parent.id] || [];

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <DashboardLayout title="Parent Details">
      {/* Back Button & Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/parent-management')}
          className="flex items-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] mb-4 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Parent Management</span>
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[#58595B] mb-1">{parent.name}</h2>
            <p className="text-sm text-[#58595B]/70">Parent ID: {parent.id}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] text-[#58595B] rounded-lg hover:bg-[rgba(88,89,91,0.1)] transition-colors"
            >
              <Edit size={18} />
              <span>Edit Parent</span>
            </button>
          </div>
        </div>
      </div>

      {/* Parent Information Card */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <h3 className="text-[#58595B] mb-6">Parent Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-[#2F9CC5]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <User size={24} className="text-[#2F9CC5]" />
            </div>
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Full Name</p>
              <p className="text-[#58595B]">{parent.name}</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-[#8CC63F]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail size={24} className="text-[#8CC63F]" />
            </div>
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Email</p>
              <p className="text-[#58595B]">{parent.email}</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-[#F05A28]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone size={24} className="text-[#F05A28]" />
            </div>
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Phone Number</p>
              <p className="text-[#58595B]">{parent.phone}</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-[#1F6FA9]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin size={24} className="text-[#1F6FA9]" />
            </div>
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Address</p>
              <p className="text-[#58595B]">
                {parent.address || '123 Main Street, Springfield, IL 62701'}
              </p>
            </div>
          </div>

          {/* Status */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-[#8CC63F]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Activity size={24} className="text-[#8CC63F]" />
            </div>
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Status</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm ${
                  parent.status === 'Active'
                    ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                    : 'bg-[#58595B]/10 text-[#58595B]/70'
                }`}
              >
                {parent.status}
              </span>
            </div>
          </div>

          {/* Number of Children */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-[#2F9CC5]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users size={24} className="text-[#2F9CC5]" />
            </div>
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Number of Children</p>
              <p className="text-[#58595B]">{parent.numberOfChildren}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Children Section */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <h3 className="text-[#58595B] mb-6">Children</h3>

        {children.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {children.map((child) => (
              <div
                key={child.id}
                className="p-4 border border-[rgba(88,89,91,0.2)] rounded-lg hover:border-[#2F9CC5] transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[#58595B] font-medium mb-1">{child.name}</p>
                    <p className="text-sm text-[#58595B]/70">
                      Age: {calculateAge(child.dateOfBirth)} years
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      child.registrationStatus === 'Registered'
                        ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                        : child.registrationStatus === 'Completed'
                        ? 'bg-[#2F9CC5]/10 text-[#2F9CC5]'
                        : 'bg-[#F05A28]/10 text-[#F05A28]'
                    }`}
                  >
                    {child.registrationStatus}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedChild(child)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#2F9CC5]/10 text-[#2F9CC5] rounded-lg hover:bg-[#2F9CC5]/20 transition-colors"
                >
                  <Eye size={16} />
                  <span>View Details</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-[#58595B]/70">No children registered yet</p>
          </div>
        )}
      </div>

      {/* Child Detail Section (shown when a child is selected) */}
      {selectedChild && (
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Child Details: {selectedChild.name}</h3>
            <button
              onClick={() => setSelectedChild(null)}
              className="text-[#58595B]/70 hover:text-[#58595B] transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Child Information */}
          <div className="mb-6">
            <h4 className="text-sm text-[#58595B] mb-4">Basic Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-[#F5F5F5] rounded-lg">
                <p className="text-sm text-[#58595B]/70 mb-1">Full Name</p>
                <p className="text-[#58595B]">{selectedChild.name}</p>
              </div>
              <div className="p-4 bg-[#F5F5F5] rounded-lg">
                <p className="text-sm text-[#58595B]/70 mb-1">Age</p>
                <p className="text-[#58595B]">
                  {calculateAge(selectedChild.dateOfBirth)} years old
                </p>
              </div>
              <div className="p-4 bg-[#F5F5F5] rounded-lg">
                <p className="text-sm text-[#58595B]/70 mb-1">Date of Birth</p>
                <p className="text-[#58595B]">{formatDate(selectedChild.dateOfBirth)}</p>
              </div>
            </div>
          </div>

          {/* Registrations & Events */}
          <div className="mb-6">
            <h4 className="text-sm text-[#58595B] mb-4">Event Participation</h4>
            {selectedChild.registrations.length > 0 ? (
              <div className="overflow-hidden rounded-lg border border-[rgba(88,89,91,0.2)]">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F5F5F5]">
                      <th className="text-left px-4 py-3 text-sm text-[#58595B]">Event Name</th>
                      <th className="text-left px-4 py-3 text-sm text-[#58595B]">Event Date</th>
                      <th className="text-left px-4 py-3 text-sm text-[#58595B]">Status</th>
                      <th className="text-left px-4 py-3 text-sm text-[#58595B]">
                        Check-In Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedChild.registrations.map((registration, index) => (
                      <tr
                        key={registration.id}
                        className={`${
                          index !== selectedChild.registrations.length - 1
                            ? 'border-b border-[rgba(88,89,91,0.1)]'
                            : ''
                        } hover:bg-[#F5F5F5]/50 transition-colors`}
                      >
                        <td className="px-4 py-3 text-[#58595B]">{registration.eventName}</td>
                        <td className="px-4 py-3 text-[#58595B]">
                          {formatDate(registration.eventDate)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-sm ${
                              registration.status === 'Completed'
                                ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                                : registration.status === 'Scheduled'
                                ? 'bg-[#2F9CC5]/10 text-[#2F9CC5]'
                                : 'bg-[#F05A28]/10 text-[#F05A28]'
                            }`}
                          >
                            {registration.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-sm ${
                              registration.checkInStatus === 'Checked In'
                                ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                                : registration.checkInStatus === 'Not Checked In'
                                ? 'bg-[#F05A28]/10 text-[#F05A28]'
                                : 'bg-[#58595B]/10 text-[#58595B]/70'
                            }`}
                          >
                            {registration.checkInStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 border border-[rgba(88,89,91,0.2)] rounded-lg">
                <p className="text-[#58595B]/70">No registrations found</p>
              </div>
            )}
          </div>

          {/* Actions */}
          {selectedChild.registrationStatus === 'Pending' && (
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors">
                <Send size={18} />
                <span>Send Reminder</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-[rgba(88,89,91,0.2)] p-6 flex items-center justify-between">
              <h2 className="text-[#58595B]">Edit Parent Information</h2>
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
                  Full Name <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={editFormData.name}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#58595B] mb-2">
                  Email Address <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="email"
                  value={editFormData.email}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#58595B] mb-2">
                  Phone Number <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="tel"
                  value={editFormData.phone}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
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
                onClick={() => {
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
    </DashboardLayout>
  );
}