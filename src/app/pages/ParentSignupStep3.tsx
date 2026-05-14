import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ParentSignupLayout } from '../components/ParentSignupLayout';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';

const insuranceProviders = [
  { value: 'medicaid', label: 'Medicaid' },
  { value: 'chip', label: 'CHIP' },
  { value: 'private', label: 'Private Insurance' },
  { value: 'uninsured', label: 'Uninsured' },
  { value: 'other', label: 'Other' },
];

const coverageTypes = [
  { value: 'full', label: 'Full Coverage' },
  { value: 'partial', label: 'Partial Coverage' },
  { value: 'none', label: 'No Coverage' },
];

export default function ParentSignupStep3() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    insuranceProvider: '',
    coverageType: '',
    policyNumber: '',
    groupNumber: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('parentSignupStep3', JSON.stringify(formData));
    navigate('/parent/signup/step4');
  };

  const handleBack = () => {
    navigate('/parent/signup/step2');
  };

  return (
    <ParentSignupLayout currentStep={3}>
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
        <h2 className="text-[#58595B] mb-6">Insurance Information</h2>

        <form onSubmit={handleNext} className="space-y-6">
          {/* Insurance Provider */}
          <div>
            <label className="block text-[#58595B] mb-2">Insurance Provider</label>
            <CustomSelect
              options={insuranceProviders}
              value={formData.insuranceProvider}
              onChange={(value) => handleChange('insuranceProvider', value)}
              placeholder="Select insurance provider"
            />
          </div>

          {/* Coverage Type */}
          <div>
            <label className="block text-[#58595B] mb-2">Coverage Type</label>
            <CustomSelect
              options={coverageTypes}
              value={formData.coverageType}
              onChange={(value) => handleChange('coverageType', value)}
              placeholder="Select coverage type"
            />
          </div>

          {/* Policy Number */}
          {formData.insuranceProvider && formData.insuranceProvider !== 'uninsured' && (
            <>
              <div>
                <label className="block text-[#58595B] mb-2">Policy Number</label>
                <input
                  type="text"
                  value={formData.policyNumber}
                  onChange={(e) => handleChange('policyNumber', e.target.value)}
                  placeholder="Enter policy number"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">Group Number (Optional)</label>
                <input
                  type="text"
                  value={formData.groupNumber}
                  onChange={(e) => handleChange('groupNumber', e.target.value)}
                  placeholder="Enter group number"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                />
              </div>
            </>
          )}

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button type="button" onClick={handleBack} variant="outline" className="flex-1 py-3">
              Back
            </Button>
            <Button type="submit" className="flex-1 py-3">
              Next
            </Button>
          </div>
        </form>
      </div>
    </ParentSignupLayout>
  );
}
