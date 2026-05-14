import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ParentSignupLayout } from '../components/ParentSignupLayout';
import { Button } from '../components/Button';

export default function ParentSignupStep2() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    isUninsured: '',
    receivesPublicAssistance: '',
    incomeQualifies: '',
    hasSpecialNeeds: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('parentSignupStep2', JSON.stringify(formData));
    navigate('/parent/signup/step3');
  };

  const handleBack = () => {
    navigate('/parent/signup/step1');
  };

  return (
    <ParentSignupLayout currentStep={2}>
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
        <h2 className="text-[#58595B] mb-6">Eligibility Questions</h2>

        <form onSubmit={handleNext} className="space-y-8">
          {/* Question 1 */}
          <div>
            <label className="block text-[#58595B] mb-3">
              Is your child uninsured or underinsured?
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg cursor-pointer hover:border-[#2F9CC5] transition-all">
                <input
                  type="radio"
                  name="isUninsured"
                  value="yes"
                  checked={formData.isUninsured === 'yes'}
                  onChange={(e) => handleChange('isUninsured', e.target.value)}
                  className="w-5 h-5 text-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20"
                  required
                />
                <span className="text-[#58595B]">Yes</span>
              </label>
              <label className="flex items-center gap-3 p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg cursor-pointer hover:border-[#2F9CC5] transition-all">
                <input
                  type="radio"
                  name="isUninsured"
                  value="no"
                  checked={formData.isUninsured === 'no'}
                  onChange={(e) => handleChange('isUninsured', e.target.value)}
                  className="w-5 h-5 text-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20"
                />
                <span className="text-[#58595B]">No</span>
              </label>
            </div>
          </div>

          {/* Question 2 */}
          <div>
            <label className="block text-[#58595B] mb-3">
              Does your family receive public assistance (Medicaid, SNAP, etc.)?
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg cursor-pointer hover:border-[#2F9CC5] transition-all">
                <input
                  type="radio"
                  name="receivesPublicAssistance"
                  value="yes"
                  checked={formData.receivesPublicAssistance === 'yes'}
                  onChange={(e) => handleChange('receivesPublicAssistance', e.target.value)}
                  className="w-5 h-5 text-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20"
                  required
                />
                <span className="text-[#58595B]">Yes</span>
              </label>
              <label className="flex items-center gap-3 p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg cursor-pointer hover:border-[#2F9CC5] transition-all">
                <input
                  type="radio"
                  name="receivesPublicAssistance"
                  value="no"
                  checked={formData.receivesPublicAssistance === 'no'}
                  onChange={(e) => handleChange('receivesPublicAssistance', e.target.value)}
                  className="w-5 h-5 text-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20"
                />
                <span className="text-[#58595B]">No</span>
              </label>
            </div>
          </div>

          {/* Question 3 */}
          <div>
            <label className="block text-[#58595B] mb-3">
              Does your household income qualify for free or reduced-price school meals?
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg cursor-pointer hover:border-[#2F9CC5] transition-all">
                <input
                  type="radio"
                  name="incomeQualifies"
                  value="yes"
                  checked={formData.incomeQualifies === 'yes'}
                  onChange={(e) => handleChange('incomeQualifies', e.target.value)}
                  className="w-5 h-5 text-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20"
                  required
                />
                <span className="text-[#58595B]">Yes</span>
              </label>
              <label className="flex items-center gap-3 p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg cursor-pointer hover:border-[#2F9CC5] transition-all">
                <input
                  type="radio"
                  name="incomeQualifies"
                  value="no"
                  checked={formData.incomeQualifies === 'no'}
                  onChange={(e) => handleChange('incomeQualifies', e.target.value)}
                  className="w-5 h-5 text-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20"
                />
                <span className="text-[#58595B]">No</span>
              </label>
            </div>
          </div>

          {/* Question 4 */}
          <div>
            <label className="block text-[#58595B] mb-3">
              Does your child have special healthcare needs?
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg cursor-pointer hover:border-[#2F9CC5] transition-all">
                <input
                  type="radio"
                  name="hasSpecialNeeds"
                  value="yes"
                  checked={formData.hasSpecialNeeds === 'yes'}
                  onChange={(e) => handleChange('hasSpecialNeeds', e.target.value)}
                  className="w-5 h-5 text-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20"
                  required
                />
                <span className="text-[#58595B]">Yes</span>
              </label>
              <label className="flex items-center gap-3 p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg cursor-pointer hover:border-[#2F9CC5] transition-all">
                <input
                  type="radio"
                  name="hasSpecialNeeds"
                  value="no"
                  checked={formData.hasSpecialNeeds === 'no'}
                  onChange={(e) => handleChange('hasSpecialNeeds', e.target.value)}
                  className="w-5 h-5 text-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20"
                />
                <span className="text-[#58595B]">No</span>
              </label>
            </div>
          </div>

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
