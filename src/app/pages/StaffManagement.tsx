import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { FormInput } from '../components/FormInput';
import { CustomSelect } from '../components/CustomSelect';
import { Plus } from 'lucide-react';

interface Staff {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  status: 'Active' | 'Inactive';
}

// Role options
const roleOptions = [
  { value: 'admin', label: 'Administrator' },
  { value: 'nurse', label: 'Nurse' },
  { value: 'physician', label: 'Physician' },
  { value: 'coordinator', label: 'Coordinator' },
  { value: 'volunteer', label: 'Volunteer' },
];

// Mock data
const mockStaff: Staff[] = [
  {
    id: 'STF001',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@projectlink.org',
    phone: '(555) 123-4567',
    role: 'Administrator',
    status: 'Active',
  },
  {
    id: 'STF002',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@projectlink.org',
    phone: '(555) 234-5678',
    role: 'Physician',
    status: 'Active',
  },
  {
    id: 'STF003',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@projectlink.org',
    phone: '(555) 345-6789',
    role: 'Nurse',
    status: 'Active',
  },
  {
    id: 'STF004',
    firstName: 'David',
    lastName: 'Thompson',
    email: 'david.thompson@projectlink.org',
    phone: '(555) 456-7890',
    role: 'Coordinator',
    status: 'Inactive',
  },
  {
    id: 'STF005',
    firstName: 'Jessica',
    lastName: 'Martinez',
    email: 'jessica.martinez@projectlink.org',
    phone: '(555) 567-8901',
    role: 'Volunteer',
    status: 'Active',
  },
];

const tableColumns = [
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone Number', width: '150px' },
  { key: 'role', label: 'Role', width: '140px' },
  { key: 'status', label: 'Status', width: '120px' },
];

export default function StaffManagement() {
  const [staff, setStaff] = useState<Staff[]>(mockStaff);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    password: '',
    confirmPassword: '',
  });

  const handleAddStaff = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: '',
      password: '',
      confirmPassword: '',
    });
    setIsAddModalOpen(true);
  };

  const handleEditStaff = (staffMember: Staff) => {
    setSelectedStaff(staffMember);
    
    // Find the role value from the role label
    const roleOption = roleOptions.find(
      (opt) => opt.label === staffMember.role
    );
    
    setFormData({
      firstName: staffMember.firstName,
      lastName: staffMember.lastName,
      email: staffMember.email,
      phone: staffMember.phone,
      role: roleOption?.value || '',
      password: '',
      confirmPassword: '',
    });
    setIsEditModalOpen(true);
  };

  const handleSaveStaff = () => {
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const selectedRole = roleOptions.find((opt) => opt.value === formData.role);

    const newStaff: Staff = {
      id: `STF${String(staff.length + 1).padStart(3, '0')}`,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      role: selectedRole?.label || '',
      status: 'Active',
    };

    setStaff([...staff, newStaff]);
    setIsAddModalOpen(false);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: '',
      password: '',
      confirmPassword: '',
    });
  };

  const handleUpdateStaff = () => {
    if (!selectedStaff) return;

    const selectedRole = roleOptions.find((opt) => opt.value === formData.role);

    setStaff(
      staff.map((member) =>
        member.id === selectedStaff.id
          ? {
              ...member,
              firstName: formData.firstName,
              lastName: formData.lastName,
              email: formData.email,
              phone: formData.phone,
              role: selectedRole?.label || formData.role,
            }
          : member
      )
    );

    setIsEditModalOpen(false);
    setSelectedStaff(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: '',
      password: '',
      confirmPassword: '',
    });
  };

  const handleToggleStatus = (staffMember: Staff) => {
    setStaff(
      staff.map((member) =>
        member.id === staffMember.id
          ? { ...member, status: member.status === 'Active' ? 'Inactive' : 'Active' }
          : member
      )
    );
  };

  const handleFormChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <DashboardLayout title="Staff Management">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[#58595B] mb-1">Manage Staff</h2>
          <p className="text-sm text-[#58595B]/70">
            Add and manage staff members for back-to-school clinic events
          </p>
        </div>
        <button
          onClick={handleAddStaff}
          className="flex items-center gap-2 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
        >
          <Plus size={20} />
          <span>Add Staff</span>
        </button>
      </div>

      {staff.length > 0 ? (
        <DataTable
          columns={tableColumns}
          data={staff}
          onEdit={handleEditStaff}
          onToggleStatus={handleToggleStatus}
        />
      ) : (
        <div className="bg-white rounded-xl border border-[rgba(88,89,91,0.2)] p-16 text-center">
          <p className="text-[#58595B]/70 mb-6">No staff members added yet</p>
          <button
            onClick={handleAddStaff}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
          >
            <Plus size={20} />
            <span>Add Staff</span>
          </button>
        </div>
      )}

      {/* Add Staff Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Staff"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="First Name"
              value={formData.firstName}
              onChange={(e) => handleFormChange('firstName', e.target.value)}
              placeholder="Enter first name"
            />

            <FormInput
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => handleFormChange('lastName', e.target.value)}
              placeholder="Enter last name"
            />
          </div>

          <FormInput
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => handleFormChange('email', e.target.value)}
            placeholder="Enter email address"
          />

          <FormInput
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleFormChange('phone', e.target.value)}
            placeholder="(555) 123-4567"
          />

          <div>
            <label className="block mb-2 text-[#58595B]">Role</label>
            <CustomSelect
              options={roleOptions}
              value={formData.role}
              onChange={(value) => handleFormChange('role', value)}
              placeholder="Select role"
            />
          </div>

          <FormInput
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => handleFormChange('password', e.target.value)}
            placeholder="Enter password"
          />

          <FormInput
            label="Confirm Password"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleFormChange('confirmPassword', e.target.value)}
            placeholder="Confirm password"
          />

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleSaveStaff}
              className="flex-1 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
            >
              Create Staff
            </button>
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="flex-1 px-6 py-3 bg-[#F5F5F5] text-[#58595B] rounded-lg hover:bg-[rgba(88,89,91,0.1)] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Staff Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Staff"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="First Name"
              value={formData.firstName}
              onChange={(e) => handleFormChange('firstName', e.target.value)}
              placeholder="Enter first name"
            />

            <FormInput
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => handleFormChange('lastName', e.target.value)}
              placeholder="Enter last name"
            />
          </div>

          <FormInput
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => handleFormChange('email', e.target.value)}
            placeholder="Enter email address"
          />

          <FormInput
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleFormChange('phone', e.target.value)}
            placeholder="(555) 123-4567"
          />

          <div>
            <label className="block mb-2 text-[#58595B]">Role</label>
            <CustomSelect
              options={roleOptions}
              value={formData.role}
              onChange={(value) => handleFormChange('role', value)}
              placeholder="Select role"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleUpdateStaff}
              className="flex-1 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
            >
              Update Staff
            </button>
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="flex-1 px-6 py-3 bg-[#F5F5F5] text-[#58595B] rounded-lg hover:bg-[rgba(88,89,91,0.1)] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
