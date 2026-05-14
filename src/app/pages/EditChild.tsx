import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { ArrowLeft } from 'lucide-react';

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

const gradeOptions = [
  { value: 'pre-k', label: 'Pre-K' },
  { value: 'k', label: 'Kindergarten' },
  { value: '1', label: '1st Grade' },
  { value: '2', label: '2nd Grade' },
  { value: '3', label: '3rd Grade' },
  { value: '4', label: '4th Grade' },
  { value: '5', label: '5th Grade' },
  { value: '6', label: '6th Grade' },
  { value: '7', label: '7th Grade' },
  { value: '8', label: '8th Grade' },
  { value: '9', label: '9th Grade' },
  { value: '10', label: '10th Grade' },
  { value: '11', label: '11th Grade' },
  { value: '12', label: '12th Grade' },
];

// Mock data
const mockChild = {
  id: '1',
  firstName: 'Emma',
  lastName: 'Johnson',
  dateOfBirth: '2015-08-15',
  gender: 'female',
  grade: '3',
  school: 'Lincoln Elementary School',
  medicalNotes: 'Allergic to penicillin',
};

export default function EditChild() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState(mockChild);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock save
    console.log('Child updated:', formData);
    navigate(`/parent/my-children/${id}`);
  };

  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(`/parent/my-children/${id}`)}
          className="flex items-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Profile
        </button>

        <div className="mb-8">
          <h2 className="text-[#58595B] mb-2">Edit Child Information</h2>
          <p className="text-[#58595B]/70">Update your child's details</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">
                  First Name <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  placeholder="Enter first name"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  Last Name <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  placeholder="Enter last name"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>
            </div>

            {/* Date of Birth & Gender */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">
                  Date of Birth <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  Gender <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={genderOptions}
                  value={formData.gender}
                  onChange={(value) => handleChange('gender', value)}
                  placeholder="Select gender"
                />
              </div>
            </div>

            {/* Grade & School */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">
                  Grade <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={gradeOptions}
                  value={formData.grade}
                  onChange={(value) => handleChange('grade', value)}
                  placeholder="Select grade"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  School <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.school}
                  onChange={(e) => handleChange('school', e.target.value)}
                  placeholder="Enter school name"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>
            </div>

            {/* Medical Notes */}
            <div>
              <label className="block text-[#58595B] mb-2">Medical Notes (Optional)</label>
              <textarea
                value={formData.medicalNotes}
                onChange={(e) => handleChange('medicalNotes', e.target.value)}
                placeholder="Any medical conditions, allergies, or special needs"
                rows={4}
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                onClick={() => navigate(`/parent/my-children/${id}`)}
                variant="outline"
                className="flex-1 py-3"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 py-3">
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
