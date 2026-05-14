import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';

const yesNoOptions = [
  { value: '', label: 'Select' },
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'not-sure', label: 'Not Sure' },
];

export default function AddChildStep2() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    schoolEnrollment: '',
    vaccineStatus: '',
    hasDH680: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('addChild_step2', JSON.stringify(formData));
    navigate('/parent/my-children/add/step3');
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            {/* Step 1 - Complete */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Insurance</span>
            </div>

            <div className="w-24 h-0.5 bg-[#8CC63F]" />

            {/* Step 2 - Active */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2F9CC5] text-white rounded-full flex items-center justify-center">
                2
              </div>
              <span className="text-[#58595B]">Qualifying</span>
            </div>

            <div className="w-24 h-0.5 bg-[rgba(88,89,91,0.2)]" />

            {/* Step 3 */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)] rounded-full flex items-center justify-center">
                3
              </div>
              <span className="text-[#58595B]/40">Child Info</span>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <div className="mb-6">
            <h2 className="text-[#58595B] mb-2">Qualifying Questions</h2>
            <p className="text-[#58595B]/70">
              These answers determine the exact services your child needs.
            </p>
          </div>

          <form onSubmit={handleNext} className="space-y-8">
            {/* Question 1: School Enrollment Status */}
            <div>
              <label className="block text-[#58595B] mb-3">
                School Enrollment Status – Is your child enrolling in a Hillsborough County Public or Charter School for the first time this school year?
              </label>
              <CustomSelect
                options={yesNoOptions}
                value={formData.schoolEnrollment}
                onChange={(value) => handleChange('schoolEnrollment', value)}
                placeholder="Select"
              />
              <p className="text-sm text-[#58595B]/70 mt-2">
                If your child has previously attended a Hillsborough County Public or Charter School, select "No."
              </p>
            </div>

            {/* Question 2: Vaccine Status */}
            <div>
              <label className="block text-[#58595B] mb-3">
                Vaccine Status – Is your child up to date on all routine vaccines recommended for their age?
              </label>
              <CustomSelect
                options={yesNoOptions}
                value={formData.vaccineStatus}
                onChange={(value) => handleChange('vaccineStatus', value)}
                placeholder="Select"
              />
            </div>

            {/* Question 3: DH-680 Form */}
            <div>
              <label className="block text-[#58595B] mb-3">
                Florida School Immunization Form (DH-680) – Do you have a current DH-680 showing your child's vaccines are up to date?
              </label>
              <CustomSelect
                options={yesNoOptions}
                value={formData.hasDH680}
                onChange={(value) => handleChange('hasDH680', value)}
                placeholder="Select"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <Button
                type="button"
                onClick={() => navigate('/parent/my-children/add/step1')}
                variant="outline"
                className="flex-1 py-3"
              >
                Back
              </Button>
              <Button type="submit" className="flex-1 py-3">
                Next Step
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
