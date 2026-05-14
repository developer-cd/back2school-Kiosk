import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { Upload } from 'lucide-react';

const relationshipOptions = [
  { value: '', label: 'Select' },
  { value: 'mother', label: 'Mother' },
  { value: 'father', label: 'Father' },
  { value: 'guardian', label: 'Guardian' },
  { value: 'other', label: 'Other' },
];

const genderOptions = [
  { value: '', label: 'Select' },
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

const raceOptions = [
  { value: '', label: 'Select' },
  { value: 'white', label: 'White' },
  { value: 'black', label: 'Black or African American' },
  { value: 'asian', label: 'Asian' },
  { value: 'native', label: 'American Indian or Alaska Native' },
  { value: 'pacific', label: 'Native Hawaiian or Pacific Islander' },
  { value: 'other', label: 'Other' },
];

const ethnicityOptions = [
  { value: '', label: 'Select' },
  { value: 'hispanic', label: 'Hispanic or Latino' },
  { value: 'non-hispanic', label: 'Not Hispanic or Latino' },
];

const schoolTypeOptions = [
  { value: '', label: 'Select' },
  { value: 'public', label: 'Public' },
  { value: 'charter', label: 'Charter' },
  { value: 'private', label: 'Private' },
  { value: 'virtual', label: 'Virtual' },
  { value: 'other', label: 'Other' },
];

const gradeOptions = [
  { value: '', label: 'Select' },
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

const yesNoOptions = [
  { value: '', label: 'Select' },
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

export default function AddChildStep3() {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    relationship: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    race: '',
    ethnicity: '',
    zipCode: '',
    schoolType: '',
    schoolName: '',
    grade: '',
    hasAllergies: '',
    allergyDetails: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Combine all data from localStorage
    const step1Data = JSON.parse(localStorage.getItem('addChild_step1') || '{}');
    const step2Data = JSON.parse(localStorage.getItem('addChild_step2') || '{}');
    const completeData = {
      ...step1Data,
      ...step2Data,
      ...formData,
      uploadedFile,
    };

    // Mock save
    console.log('Child added:', completeData);

    // Clean up localStorage
    localStorage.removeItem('addChild_step1');
    localStorage.removeItem('addChild_step2');

    // Navigate to My Children
    navigate('/parent/my-children');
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

            {/* Step 2 - Complete */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8CC63F] text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <span className="text-[#58595B]">Qualifying</span>
            </div>

            <div className="w-24 h-0.5 bg-[#8CC63F]" />

            {/* Step 3 - Active */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2F9CC5] text-white rounded-full flex items-center justify-center">
                3
              </div>
              <span className="text-[#58595B]">Child Info</span>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <div className="mb-6">
            <h2 className="text-[#58595B] mb-2">Child Information</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Relationship */}
            <div>
              <label className="block text-[#58595B] mb-2">
                Relationship to Child
              </label>
              <CustomSelect
                options={relationshipOptions}
                value={formData.relationship}
                onChange={(value) => handleChange('relationship', value)}
                placeholder="Select"
              />
            </div>

            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">First Name</label>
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
                <label className="block text-[#58595B] mb-2">Last Name</label>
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
                <label className="block text-[#58595B] mb-2">Date of Birth</label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                  required
                />
                <p className="text-sm text-[#58595B]/70 mt-2">
                  Child must be at least 5 years old on or before Sept 30.
                </p>
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">Gender</label>
                <CustomSelect
                  options={genderOptions}
                  value={formData.gender}
                  onChange={(value) => handleChange('gender', value)}
                  placeholder="Select"
                />
              </div>
            </div>

            {/* Race & Ethnicity */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">Race</label>
                <CustomSelect
                  options={raceOptions}
                  value={formData.race}
                  onChange={(value) => handleChange('race', value)}
                  placeholder="Select"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">Ethnicity</label>
                <CustomSelect
                  options={ethnicityOptions}
                  value={formData.ethnicity}
                  onChange={(value) => handleChange('ethnicity', value)}
                  placeholder="Select"
                />
              </div>
            </div>

            {/* Zip Code */}
            <div>
              <label className="block text-[#58595B] mb-2">Zip Code</label>
              <input
                type="text"
                value={formData.zipCode}
                onChange={(e) => handleChange('zipCode', e.target.value)}
                placeholder="Enter zip code"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* School Type & School Name */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[#58595B] mb-2">School Type</label>
                <CustomSelect
                  options={schoolTypeOptions}
                  value={formData.schoolType}
                  onChange={(value) => handleChange('schoolType', value)}
                  placeholder="Select"
                />
              </div>

              <div>
                <label className="block text-[#58595B] mb-2">
                  School Name <span className="text-[#58595B]/70">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.schoolName}
                  onChange={(e) => handleChange('schoolName', e.target.value)}
                  placeholder="Enter school name"
                  className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                />
              </div>
            </div>

            {/* Grade Level */}
            <div>
              <label className="block text-[#58595B] mb-2">Grade Level Entering</label>
              <CustomSelect
                options={gradeOptions}
                value={formData.grade}
                onChange={(value) => handleChange('grade', value)}
                placeholder="Select"
              />
            </div>

            {/* Health Information Section */}
            <div className="pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <h3 className="text-[#58595B] mb-6">Health Information</h3>

              {/* Allergies */}
              <div className="mb-6">
                <label className="block text-[#58595B] mb-2">
                  Does your child have any allergies?
                </label>
                <CustomSelect
                  options={yesNoOptions}
                  value={formData.hasAllergies}
                  onChange={(value) => handleChange('hasAllergies', value)}
                  placeholder="Select"
                />
              </div>

              {/* Allergy Details - Show when "Yes" is selected */}
              {formData.hasAllergies === 'yes' && (
                <div className="mb-6">
                  <label className="block text-[#58595B] mb-2">
                    Please provide allergy details
                  </label>
                  <textarea
                    value={formData.allergyDetails}
                    onChange={(e) => handleChange('allergyDetails', e.target.value)}
                    placeholder="Describe the allergies and any reactions"
                    className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all min-h-[100px] resize-y"
                    rows={4}
                  />
                </div>
              )}

              {/* Upload Immunization Records */}
              <div>
                <label className="block text-[#58595B] mb-2">
                  Upload Immunization Records <span className="text-[#58595B]/70">(Optional)</span>
                </label>
                
                {uploadedFile ? (
                  <div className="border-2 border-[#8CC63F] rounded-lg p-6 bg-[#8CC63F]/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[#8CC63F] mb-1">File Uploaded Successfully</p>
                        <p className="text-sm text-[#58595B]/70">{uploadedFile}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setUploadedFile(null)}
                        className="text-[#F05A28] hover:text-[#F05A28]/80 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="block border-2 border-dashed border-[rgba(88,89,91,0.2)] rounded-lg p-6 text-center cursor-pointer hover:border-[#2F9CC5] hover:bg-[#2F9CC5]/5 transition-all">
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Upload size={32} className="mx-auto mb-3 text-[#58595B]/40" />
                    <p className="text-[#58595B] mb-1">Click to upload or drag and drop</p>
                    <p className="text-sm text-[#58595B]/70">PDF, JPG, PNG up to 10MB</p>
                  </label>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6 border-t border-[rgba(88,89,91,0.2)]">
              <Button
                type="button"
                onClick={() => navigate('/parent/my-children/add/step2')}
                variant="outline"
                className="flex-1 py-3"
              >
                Back
              </Button>
              <Button type="submit" className="flex-1 py-3">
                Complete Registration
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
