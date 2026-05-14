import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { Checkbox } from '../components/Checkbox';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

const phoneTypeOptions = [
  { value: 'mobile', label: 'Mobile' },
  { value: 'home', label: 'Home' },
  { value: 'work', label: 'Work' },
];

const stateOptions = [
  { value: 'FL', label: 'Florida' },
  { value: 'AL', label: 'Alabama' },
  { value: 'GA', label: 'Georgia' },
];

const languageOptions = [
  { value: 'english', label: 'English' },
  { value: 'spanish', label: 'Spanish' },
];

const translationLanguageOptions = [
  { value: 'none', label: 'No Translation Required' },
  { value: 'arabic', label: 'Arabic' },
  { value: 'chinese', label: 'Chinese' },
  { value: 'haitian-creole', label: 'Haitian Creole' },
  { value: 'italian', label: 'Italian' },
  { value: 'korean', label: 'Korean' },
  { value: 'mandarin', label: 'Mandarin' },
  { value: 'russian', label: 'Russian' },
  { value: 'spanish', label: 'Spanish' },
  { value: 'ukrainian', label: 'Ukrainian' },
  { value: 'urdu', label: 'Urdu (Pakistan)' },
  { value: 'asl', label: 'American Sign Language' },
];

export default function ParentCreateAccountRegistration() {
  const navigate = useNavigate();
  const [showAdditionalGuardian, setShowAdditionalGuardian] = useState<boolean | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    primaryPhone: '',
    phoneType: '',
    numberOfChildren: '',
    password: '',
    confirmPassword: '',
    streetAddress: '',
    unitApartment: '',
    city: '',
    state: 'FL',
    zipCode: '',
    preferredLanguage: '',
    translationLanguage: '',
    acknowledgment1: false,
    acknowledgment2: false,
    acknowledgment3: false,
    // Additional Guardian fields
    guardianFirstName: '',
    guardianLastName: '',
    guardianRelationship: '',
    guardianEmail: '',
    guardianPhone: '',
    guardianPhoneType: 'mobile',
  });

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save to localStorage
    localStorage.setItem('parentRegistrationData', JSON.stringify(formData));
    navigate('/parent/create-account/send-code');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] py-8 px-8">
      <div className="w-full max-w-5xl mx-auto">
        {/* Main Form */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-10">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto mx-auto mb-4" />
            <h1 className="text-[#58595B] mb-2">Back2School Clinic Scheduler</h1>
          </div>

          {/* Progress Stepper */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Pre-Registration</span>
            </div>
            <div className="w-24 h-0.5 bg-[#8CC63F]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2F9CC5] text-white rounded-full flex items-center justify-center">
                2
              </div>
              <span className="text-[#58595B]">Parent Registration</span>
            </div>
            <div className="w-24 h-0.5 bg-[rgba(88,89,91,0.2)]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)] rounded-full flex items-center justify-center">
                3
              </div>
              <span className="text-[#58595B]/40">Verification</span>
            </div>
            <div className="w-24 h-0.5 bg-[rgba(88,89,91,0.2)]" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F5F5F5] text-[#58595B]/40 border-2 border-[rgba(88,89,91,0.2)] rounded-full flex items-center justify-center">
                4
              </div>
              <span className="text-[#58595B]/40">Payment</span>
            </div>
          </div>

          <h2 className="text-[#58595B] mb-8">Parent / Guardian Registration</h2>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* SECTION 2.1: Parent / Guardian Details */}
            <div>
              <h3 className="text-[#58595B] mb-6">2.1 Parent / Guardian Details</h3>
              <div className="space-y-6">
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
                      placeholder="(123) 456-7890"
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
                  <input
                    type="number"
                    value={formData.numberOfChildren}
                    onChange={(e) => handleChange('numberOfChildren', e.target.value)}
                    placeholder="Enter number"
                    min="1"
                    className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    required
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
                      placeholder="Enter password"
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                      minLength={6}
                    />
                    <p className="text-sm text-[#58595B]/70 mt-1">Must be at least 6 characters</p>
                  </div>
                  <div>
                    <label className="block text-[#58595B] mb-2">
                      Confirm Password <span className="text-[#F05A28]">*</span>
                    </label>
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      placeholder="Confirm password"
                      className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2.2: Address Information */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6">2.2 Address Information</h3>
              <div className="space-y-6">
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
                    value={formData.unitApartment}
                    onChange={(e) => handleChange('unitApartment', e.target.value)}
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
            </div>

            {/* SECTION 2.3: Language Preferences */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6">2.3 Language Preferences</h3>
              <div className="space-y-6">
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
                    <label className="block text-[#58595B] mb-2">
                      Translation Language (Optional)
                    </label>
                    <CustomSelect
                      options={translationLanguageOptions}
                      value={formData.translationLanguage}
                      onChange={(value) => handleChange('translationLanguage', value)}
                      placeholder="Select translation language"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2.4: Additional Parent / Guardian */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6">2.4 Additional Parent / Guardian (Optional)</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[#58595B] mb-4">
                    Would you like to add an additional Parent/Guardian contact?
                  </p>
                  <div className="flex gap-4">
                    <Button
                      type="button"
                      onClick={() => setShowAdditionalGuardian(true)}
                      variant={showAdditionalGuardian === true ? 'default' : 'outline'}
                      className="px-12 py-3"
                    >
                      Yes
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setShowAdditionalGuardian(false)}
                      variant={showAdditionalGuardian === false ? 'default' : 'outline'}
                      className="px-12 py-3"
                    >
                      No
                    </Button>
                  </div>
                </div>
                {showAdditionalGuardian && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[#58595B] mb-2">
                          First Name <span className="text-[#F05A28]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.guardianFirstName}
                          onChange={(e) => handleChange('guardianFirstName', e.target.value)}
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
                          value={formData.guardianLastName}
                          onChange={(e) => handleChange('guardianLastName', e.target.value)}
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
                        value={formData.guardianEmail}
                        onChange={(e) => handleChange('guardianEmail', e.target.value)}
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
                          value={formData.guardianPhone}
                          onChange={(e) => handleChange('guardianPhone', e.target.value)}
                          placeholder="(123) 456-7890"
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
                          value={formData.guardianPhoneType}
                          onChange={(value) => handleChange('guardianPhoneType', value)}
                          placeholder="Select phone type"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#58595B] mb-2">
                        Relationship to Child <span className="text-[#F05A28]">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.guardianRelationship}
                        onChange={(e) => handleChange('guardianRelationship', e.target.value)}
                        placeholder="Enter relationship"
                        className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                        required
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SECTION 2.5: Required Acknowledgments */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6">2.5 Required Acknowledgments</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <Checkbox
                      checked={formData.acknowledgment1}
                      onChange={(checked) => handleChange('acknowledgment1', checked)}
                    />
                  </div>
                  <span className="text-[#58595B]">
                    I acknowledge that I have read and understand the clinic policies and procedures.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <Checkbox
                      checked={formData.acknowledgment2}
                      onChange={(checked) => handleChange('acknowledgment2', checked)}
                    />
                  </div>
                  <span className="text-[#58595B]">
                    I consent to my child receiving medical services at the Back2School Clinic.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <Checkbox
                      checked={formData.acknowledgment3}
                      onChange={(checked) => handleChange('acknowledgment3', checked)}
                    />
                  </div>
                  <span className="text-[#58595B]">
                    I agree to the terms and conditions of service.
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6">
              <Button
                type="button"
                onClick={() => navigate('/parent/create-account/pre-registration')}
                variant="outline"
                className="flex-1 py-3"
              >
                Back
              </Button>
              <Button type="submit" className="flex-1 py-3">
                Next: Verify Phone
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}