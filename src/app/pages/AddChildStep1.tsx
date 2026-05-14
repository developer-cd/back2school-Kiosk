import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { Checkbox } from '../components/Checkbox';

const yesNoOptions = [
  { value: 'no', label: 'No' },
  { value: 'yes', label: 'Yes' },
  { value: 'not-sure', label: 'Not Sure' },
];

const healthcareOptions = [
  { value: '', label: 'Select an option' },
  { value: 'no-coverage', label: 'No Healthcare Coverage' },
  { value: 'florida-kidcare', label: 'Florida KidCare' },
  { value: 'aetna-medicaid', label: 'Aetna (Medicaid)' },
  { value: 'blue-cross-blue-shield-medicaid', label: 'Blue Cross Blue Shield (Medicaid)' },
  { value: 'cigna-medicaid', label: 'Cigna (Medicaid)' },
  { value: 'humana-medicaid', label: 'Humana (Medicaid)' },
  { value: 'molina-healthcare-medicaid', label: 'Molina Healthcare (Medicaid)' },
  { value: 'simply-healthcare-medicaid', label: 'Simply Healthcare (Medicaid)' },
  { value: 'sunshine-health-ambetter-medicaid', label: 'Sunshine Health | Ambetter (Medicaid)' },
  { value: 'united-healthcare-medicaid', label: 'United Healthcare (Medicaid)' },
  { value: 'wellcare-medicaid', label: 'Wellcare (Medicaid)' },
  { value: 'tricare', label: 'Tricare' },
  { value: 'hillsborough-county-healthcare', label: 'Hillsborough County Healthcare' },
  { value: 'other-specify', label: 'Other (Specify)' },
];

export default function AddChildStep1() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    hasPrivateInsurance: 'no',
    healthcareCoverage: '',
    otherHealthcareDetails: '',
    acknowledgment: false,
  });

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    
    // If "Yes" is selected, redirect to dashboard (not eligible)
    if (formData.hasPrivateInsurance === 'yes') {
      navigate('/parent/dashboard');
      return;
    }
    
    // Otherwise, continue to next step
    localStorage.setItem('addChild_step1', JSON.stringify(formData));
    navigate('/parent/my-children/add/step2');
  };

  // Determine button text based on selection
  const isNotEligible = formData.hasPrivateInsurance === 'yes';
  const buttonText = isNotEligible ? 'Back to Dashboard' : 'Next Step';

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            {/* Step 1 - Active */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2F9CC5] text-white rounded-full flex items-center justify-center">
                1
              </div>
              <span className="text-[#58595B]">Insurance</span>
            </div>

            <div className="w-24 h-0.5 bg-[rgba(88,89,91,0.2)]" />

            {/* Step 2 */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)] rounded-full flex items-center justify-center">
                2
              </div>
              <span className="text-[#58595B]/40">Qualifying</span>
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
          <div className="mb-8">
            <h2 className="text-[#58595B] mb-2">Insurance Eligibility</h2>
          </div>

          <form onSubmit={handleNext} className="space-y-8">
            {/* Private Insurance Question */}
            <div>
              <label className="block text-[#58595B] mb-3">
                Does your child have private health insurance through an employer or private marketplace plan (not Medicaid or Florida KidCare)?
              </label>
              <CustomSelect
                options={yesNoOptions}
                value={formData.hasPrivateInsurance}
                onChange={(value) => handleChange('hasPrivateInsurance', value)}
                placeholder="Select"
              />
              <p className="text-sm text-[#58595B]/70 mt-2">
                Medicaid plans (Sunshine Health, Molina, etc.) and Florida KidCare are eligible for clinic services.
              </p>
            </div>

            {/* Show warning message if "Yes" is selected */}
            {isNotEligible && (
              <div className="bg-[#F05A28]/10 border-2 border-[#F05A28] rounded-lg p-6">
                <p className="text-[#F05A28] font-medium mb-2">Not Eligible for Clinic Services</p>
                <p className="text-[#58595B]">
                  Children with private health insurance are not eligible for our clinic services at this time. 
                  Please use your private insurance provider for healthcare services.
                </p>
              </div>
            )}

            {/* Healthcare Coverage - Only show if NOT "Yes" */}
            {!isNotEligible && (
              <>
                <div>
                  <label className="block text-[#58595B] mb-3">
                    Select Healthcare Coverage
                  </label>
                  <CustomSelect
                    options={healthcareOptions}
                    value={formData.healthcareCoverage}
                    onChange={(value) => handleChange('healthcareCoverage', value)}
                    placeholder="Select healthcare coverage"
                  />
                </div>

                {/* Other Healthcare Details - Show if "Other (Specify)" is selected */}
                {formData.healthcareCoverage === 'other-specify' && (
                  <div>
                    <label className="block text-[#58595B] mb-3">
                      Please specify other healthcare coverage
                    </label>
                    <input
                      type="text"
                      value={formData.otherHealthcareDetails}
                      onChange={(e) => handleChange('otherHealthcareDetails', e.target.value)}
                      placeholder="Enter healthcare coverage details"
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    />
                  </div>
                )}

                {/* Acknowledgment Checkbox */}
                <div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <Checkbox
                        checked={formData.acknowledgment}
                        onChange={(checked) => handleChange('acknowledgment', checked)}
                      />
                    </div>
                    <span className="text-[#58595B]">
                      I acknowledge that my child is enrolled in Medicaid or does not have healthcare coverage. I certify this information is accurate.
                    </span>
                  </div>
                </div>
              </>
            )}

            {/* Actions */}
            <div className="flex gap-4 pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <Button
                type="button"
                onClick={() => navigate('/parent/my-children/add')}
                variant="outline"
                className="flex-1 py-3"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 py-3">
                {buttonText}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}