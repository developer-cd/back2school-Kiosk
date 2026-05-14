import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { DashboardLayout } from '../components/DashboardLayout';
import { CustomSelect } from '../components/CustomSelect';
import { Search, Eye } from 'lucide-react';

interface Parent {
  id: string;
  name: string;
  email: string;
  phone: string;
  numberOfChildren: number;
  status: 'Active' | 'Inactive';
  lastActivity: string;
}

// Mock data
const mockParents: Parent[] = [
  {
    id: 'PAR001',
    name: 'Jennifer Williams',
    email: 'jennifer.williams@email.com',
    phone: '(555) 123-4567',
    numberOfChildren: 2,
    status: 'Active',
    lastActivity: '2026-03-28',
  },
  {
    id: 'PAR002',
    name: 'Michael Johnson',
    email: 'michael.johnson@email.com',
    phone: '(555) 234-5678',
    numberOfChildren: 1,
    status: 'Active',
    lastActivity: '2026-04-02',
  },
  {
    id: 'PAR003',
    name: 'Sarah Brown',
    email: 'sarah.brown@email.com',
    phone: '(555) 345-6789',
    numberOfChildren: 3,
    status: 'Active',
    lastActivity: '2026-04-05',
  },
  {
    id: 'PAR004',
    name: 'Robert Davis',
    email: 'robert.davis@email.com',
    phone: '(555) 456-7890',
    numberOfChildren: 1,
    status: 'Inactive',
    lastActivity: '2026-02-15',
  },
  {
    id: 'PAR005',
    name: 'Maria Martinez',
    email: 'maria.martinez@email.com',
    phone: '(555) 567-8901',
    numberOfChildren: 2,
    status: 'Active',
    lastActivity: '2026-04-04',
  },
];

// Filter options
const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

const locationOptions = [
  { value: 'all', label: 'All Locations' },
  { value: 'LOC001', label: 'Lincoln Elementary School' },
  { value: 'LOC002', label: 'Washington Middle School' },
  { value: 'LOC003', label: 'East Side Health Center' },
  { value: 'LOC004', label: 'Community Recreation Center' },
];

export default function ParentManagement() {
  const navigate = useNavigate();
  const [parents] = useState<Parent[]>(mockParents);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  const filteredParents = useMemo(() => {
    return parents.filter((parent) => {
      const matchesSearch =
        parent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        parent.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        parent.phone.includes(searchQuery);

      const matchesStatus =
        statusFilter === 'all' ||
        parent.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [parents, searchQuery, statusFilter]);

  const handleViewDetails = (parent: Parent) => {
    navigate(`/admin/parent-management/${parent.id}`, { state: { parent } });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <DashboardLayout title="Parent Management">
      {/* Page Header */}
      <div className="mb-6">
        <h2 className="text-[#58595B] mb-1">Manage Parents</h2>
        <p className="text-sm text-[#58595B]/70">
          View and manage parent information and their children
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="md:col-span-1">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#58595B]/50"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by parent name, email, or phone"
                className="w-full pl-10 pr-4 py-3 border border-[rgba(88,89,91,0.2)] rounded-lg text-[#58595B] placeholder:text-[#58595B]/50 focus:outline-none focus:ring-2 focus:ring-[#2F9CC5]/20 focus:border-[#2F9CC5]"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <CustomSelect
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="Filter by status"
            />
          </div>

          {/* Location Filter */}
          <div>
            <CustomSelect
              options={locationOptions}
              value={locationFilter}
              onChange={setLocationFilter}
              placeholder="Filter by location"
            />
          </div>
        </div>
      </div>

      {/* Parent List Table */}
      {filteredParents.length > 0 ? (
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F5F5]">
                <th className="text-left px-4 py-3 text-sm text-[#58595B]">Parent Name</th>
                <th className="text-left px-4 py-3 text-sm text-[#58595B]">Email</th>
                <th className="text-left px-4 py-3 text-sm text-[#58595B]">Phone Number</th>
                <th className="text-left px-4 py-3 text-sm text-[#58595B]">Children</th>
                <th className="text-left px-4 py-3 text-sm text-[#58595B]">Status</th>
                <th className="text-left px-4 py-3 text-sm text-[#58595B]">Last Activity</th>
                <th className="text-right px-4 py-3 text-sm text-[#58595B]">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredParents.map((parent, index) => (
                <tr
                  key={parent.id}
                  className={`${
                    index !== filteredParents.length - 1
                      ? 'border-b border-[rgba(88,89,91,0.1)]'
                      : ''
                  } hover:bg-[#F5F5F5]/50 transition-colors`}
                >
                  <td className="px-4 py-4 text-[#58595B]">{parent.name}</td>
                  <td className="px-4 py-4 text-[#58595B]">{parent.email}</td>
                  <td className="px-4 py-4 text-[#58595B]">{parent.phone}</td>
                  <td className="px-4 py-4 text-[#58595B]">{parent.numberOfChildren}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm ${
                        parent.status === 'Active'
                          ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                          : 'bg-[#58595B]/10 text-[#58595B]/70'
                      }`}
                    >
                      {parent.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-[#58595B]">
                    {formatDate(parent.lastActivity)}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => handleViewDetails(parent)}
                      className="inline-flex items-center justify-center w-8 h-8 text-[#2F9CC5] hover:bg-[#2F9CC5]/10 rounded transition-colors"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-16 text-center">
          <p className="text-[#58595B]/70">No parents found</p>
          <p className="text-sm text-[#58595B]/50 mt-2">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </DashboardLayout>
  );
}