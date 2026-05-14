import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { FormInput } from '../components/FormInput';
import { Plus, Edit } from 'lucide-react';

interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  status: 'Active' | 'Inactive';
}

// Mock data
const mockLocations: Location[] = [
  {
    id: 'LOC001',
    name: 'Lincoln Elementary School',
    address: '1234 Main Street',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62701',
    status: 'Active',
  },
  {
    id: 'LOC002',
    name: 'Washington Middle School',
    address: '5678 Oak Avenue',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62702',
    status: 'Active',
  },
  {
    id: 'LOC003',
    name: 'East Side Health Center',
    address: '910 Elm Street',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62703',
    status: 'Inactive',
  },
  {
    id: 'LOC004',
    name: 'Community Recreation Center',
    address: '234 Park Boulevard',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62704',
    status: 'Active',
  },
];

const tableColumns = [
  { key: 'name', label: 'Location Name' },
  { key: 'address', label: 'Address' },
  { key: 'city', label: 'City' },
  { key: 'state', label: 'State', width: '100px' },
  { key: 'status', label: 'Status', width: '120px' },
];

export default function Locations() {
  const [locations, setLocations] = useState<Location[]>(mockLocations);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const handleAddLocation = () => {
    setFormData({ name: '', address: '', city: '', state: '', zipCode: '' });
    setIsAddModalOpen(true);
  };

  const handleEditLocation = (location: Location) => {
    setSelectedLocation(location);
    setFormData({
      name: location.name,
      address: location.address,
      city: location.city,
      state: location.state,
      zipCode: location.zipCode,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveLocation = () => {
    const newLocation: Location = {
      id: `LOC${String(locations.length + 1).padStart(3, '0')}`,
      name: formData.name,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      status: 'Active',
    };

    setLocations([...locations, newLocation]);
    setIsAddModalOpen(false);
    setFormData({ name: '', address: '', city: '', state: '', zipCode: '' });
  };

  const handleUpdateLocation = () => {
    if (!selectedLocation) return;

    setLocations(
      locations.map((loc) =>
        loc.id === selectedLocation.id
          ? { ...loc, ...formData }
          : loc
      )
    );

    setIsEditModalOpen(false);
    setSelectedLocation(null);
    setFormData({ name: '', address: '', city: '', state: '', zipCode: '' });
  };

  const handleToggleStatus = (location: Location) => {
    setLocations(
      locations.map((loc) =>
        loc.id === location.id
          ? { ...loc, status: loc.status === 'Active' ? 'Inactive' : 'Active' }
          : loc
      )
    );
  };

  const handleFormChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <DashboardLayout title="Locations">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[#58595B] mb-1">Manage Locations</h2>
          <p className="text-sm text-[#58595B]/70">
            Add and manage clinic locations for back-to-school events
          </p>
        </div>
        <button
          onClick={handleAddLocation}
          className="flex items-center gap-2 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
        >
          <Plus size={20} />
          <span>Add Location</span>
        </button>
      </div>

      {locations.length > 0 ? (
        <DataTable
          columns={tableColumns}
          data={locations}
          onEdit={handleEditLocation}
          onToggleStatus={handleToggleStatus}
        />
      ) : (
        <div className="bg-white rounded-xl border border-[rgba(88,89,91,0.2)] p-16 text-center">
          <p className="text-[#58595B]/70 mb-6">No locations added yet</p>
          <button
            onClick={handleAddLocation}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
          >
            <Plus size={20} />
            <span>Add Location</span>
          </button>
        </div>
      )}

      {/* Add Location Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Location"
      >
        <div className="space-y-6">
          <FormInput
            label="Location Name"
            value={formData.name}
            onChange={(e) => handleFormChange('name', e.target.value)}
            placeholder="Enter location name"
          />

          <FormInput
            label="Address"
            value={formData.address}
            onChange={(e) => handleFormChange('address', e.target.value)}
            placeholder="Enter street address"
          />

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="City"
              value={formData.city}
              onChange={(e) => handleFormChange('city', e.target.value)}
              placeholder="Enter city"
            />

            <FormInput
              label="State"
              value={formData.state}
              onChange={(e) => handleFormChange('state', e.target.value)}
              placeholder="IL"
            />
          </div>

          <FormInput
            label="Zip Code"
            value={formData.zipCode}
            onChange={(e) => handleFormChange('zipCode', e.target.value)}
            placeholder="Enter zip code"
          />

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleSaveLocation}
              className="flex-1 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
            >
              Save Location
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

      {/* Edit Location Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Location"
      >
        <div className="space-y-6">
          <FormInput
            label="Location Name"
            value={formData.name}
            onChange={(e) => handleFormChange('name', e.target.value)}
            placeholder="Enter location name"
          />

          <FormInput
            label="Address"
            value={formData.address}
            onChange={(e) => handleFormChange('address', e.target.value)}
            placeholder="Enter street address"
          />

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="City"
              value={formData.city}
              onChange={(e) => handleFormChange('city', e.target.value)}
              placeholder="Enter city"
            />

            <FormInput
              label="State"
              value={formData.state}
              onChange={(e) => handleFormChange('state', e.target.value)}
              placeholder="IL"
            />
          </div>

          <FormInput
            label="Zip Code"
            value={formData.zipCode}
            onChange={(e) => handleFormChange('zipCode', e.target.value)}
            placeholder="Enter zip code"
          />

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleUpdateLocation}
              className="flex-1 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
            >
              Update Location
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