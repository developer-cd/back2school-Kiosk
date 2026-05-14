import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { PublicRegistrationLayout } from '../components/PublicRegistrationLayout';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';

const phoneTypeOptions = [
  { value: 'mobile', label: 'Mobile' },
  { value: 'home', label: 'Home' },
  { value: 'work', label: 'Work' },
];

const childCountOptions = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5+', label: '5+' },
];

const stateOptions = [
  { value: 'AL', label: 'Alabama' },
  { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' },
  { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' },
  { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' },
  { value: 'DE', label: 'Delaware' },
  { value: 'FL', label: 'Florida' },
  { value: 'GA', label: 'Georgia' },
  { value: 'HI', label: 'Hawaii' },
  { value: 'ID', label: 'Idaho' },
  { value: 'IL', label: 'Illinois' },
  { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' },
  { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' },
  { value: 'LA', label: 'Louisiana' },
  { value: 'ME', label: 'Maine' },
  { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' },
  { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' },
  { value: 'MS', label: 'Mississippi' },
  { value: 'MO', label: 'Missouri' },
  { value: 'MT', label: 'Montana' },
  { value: 'NE', label: 'Nebraska' },
  { value: 'NV', label: 'Nevada' },
  { value: 'NH', label: 'New Hampshire' },
  { value: 'NJ', label: 'New Jersey' },
  { value: 'NM', label: 'New Mexico' },
  { value: 'NY', label: 'New York' },
  { value: 'NC', label: 'North Carolina' },
  { value: 'ND', label: 'North Dakota' },
  { value: 'OH', label: 'Ohio' },
  { value: 'OK', label: 'Oklahoma' },
  { value: 'OR', label: 'Oregon' },
  { value: 'PA', label: 'Pennsylvania' },
  { value: 'RI', label: 'Rhode Island' },
  { value: 'SC', label: 'South Carolina' },
  { value: 'SD', label: 'South Dakota' },
  { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' },
  { value: 'UT', label: 'Utah' },
  { value: 'VT', label: 'Vermont' },
  { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' },
  { value: 'WV', label: 'West Virginia' },
  { value: 'WI', label: 'Wisconsin' },
  { value: 'WY', label: 'Wyoming' },
];

const languageOptions = [
  { value: 'english', label: 'English' },
  { value: 'spanish', label: 'Spanish' },
  { value: 'chinese', label: 'Chinese' },
  { value: 'vietnamese', label: 'Vietnamese' },
  { value: 'arabic', label: 'Arabic' },
  { value: 'other', label: 'Other' },
];

export default function ParentGuardianRegistration() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    primaryPhone: '',
    phoneType: '',
    childCount: '',
    password: '',
    confirmPassword: '',
    streetAddress: '',
    unitNumber: '',
    city: '',
    state: '',
    zipCode: '',
    preferredLanguage: '',
    translationLanguage: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    // Save data and navigate to verification
    localStorage.setItem('parentRegistrationData', JSON.stringify(formData));
    navigate('/parent/verify-phone-number');
  };

  return (
    <PublicRegistrationLayout currentStep={2}>
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)]">
        {/* Header */}
        <div className="px-8 py-6 border-b border-[rgba(88,89,91,0.2)]">
          <h2 className="text-[#58595B]">Parent / Guardian Registration</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          {/* Error Message */}
          {error && (
            <div className="px-4 py-3 bg-[#F05A28]/10 border border-[#F05A28]/20 rounded-lg text-sm text-[#F05A28]">
              {error}
            </div>
          )}

          {/* Section 2.1: Parent / Guardian Details */}
          <div className="space-y-6">
            <h3 className="text-[#58595B] pb-2 border-b border-[rgba(88,89,91,0.2)]">
              2.1 Parent / Guardian Details
            </h3>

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

            <div>
              <label className="block text-[#58595B] mb-2">
                Email Address <span className="text-[#F05A28]">*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="Enter email address"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">
                  Primary Phone <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.primaryPhone}
                  onChange={(e) => handleChange('primaryPhone', e.target.value)}
                  placeholder="Enter phone number"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  Phone Type <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={phoneTypeOptions}
                  value={formData.phoneType}
                  onChange={(value) => handleChange('phoneType', value)}
                  placeholder="Select phone type"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#58595B] mb-2">
                How many children are you registering for an appointment?{' '}
                <span className="text-[#F05A28]">*</span>
              </label>
              <CustomSelect
                options={childCountOptions}
                value={formData.childCount}
                onChange={(value) => handleChange('childCount', value)}
                placeholder="Select number of children"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">
                  Password <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder="Create a password"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  Confirm Password <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2.2: Address Information */}
          <div className="space-y-6">
            <h3 className="text-[#58595B] pb-2 border-b border-[rgba(88,89,91,0.2)]">
              2.2 Address Information
            </h3>

            <div>
              <label className="block text-[#58595B] mb-2">
                Street Address <span className="text-[#F05A28]">*</span>
              </label>
              <input
                type="text"
                value={formData.streetAddress}
                onChange={(e) => handleChange('streetAddress', e.target.value)}
                placeholder="Enter street address"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-[#58595B] mb-2">Unit / Apartment Number</label>
              <input
                type="text"
                value={formData.unitNumber}
                onChange={(e) => handleChange('unitNumber', e.target.value)}
                placeholder="Enter unit or apartment number"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
              />
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">
                  City <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder="Enter city"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">State</label>
                <CustomSelect
                  options={stateOptions}
                  value={formData.state}
                  onChange={(value) => handleChange('state', value)}
                  placeholder="Select state"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  Zip Code <span className="text-[#F05A28]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.zipCode}
                  onChange={(e) => handleChange('zipCode', e.target.value)}
                  placeholder="Enter zip code"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2.3: Language Preferences */}
          <div className="space-y-6">
            <h3 className="text-[#58595B] pb-2 border-b border-[rgba(88,89,91,0.2)]">
              2.3 Language Preferences
            </h3>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">
                  Preferred Language <span className="text-[#F05A28]">*</span>
                </label>
                <CustomSelect
                  options={languageOptions}
                  value={formData.preferredLanguage}
                  onChange={(value) => handleChange('preferredLanguage', value)}
                  placeholder="Select preferred language"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">Translation Language (Optional)</label>
                <CustomSelect
                  options={languageOptions}
                  value={formData.translationLanguage}
                  onChange={(value) => handleChange('translationLanguage', value)}
                  placeholder="Select translation language"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <Button type="submit" className="w-full py-3">
              Continue to Verification
            </Button>
          </div>
        </form>
      </div>
    </PublicRegistrationLayout>
  );
}