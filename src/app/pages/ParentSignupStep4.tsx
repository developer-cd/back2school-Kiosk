import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ParentSignupLayout } from '../components/ParentSignupLayout';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { Edit2, Trash2, Plus } from 'lucide-react';

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  grade: string;
  school: string;
}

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

export default function ParentSignupStep4() {
  const navigate = useNavigate();
  const [children, setChildren] = useState<Child[]>([]);
  const [isAddingChild, setIsAddingChild] = useState(true);
  const [editingChildId, setEditingChildId] = useState<string | null>(null);
  const [currentChild, setCurrentChild] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    grade: '',
    school: '',
  });

  const handleChange = (field: string, value: string) => {
    setCurrentChild((prev) => ({ ...prev, [field]: value }));
  };

  const calculateAge = (dob: string) => {
    if (!dob) return '';
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return `${age} years old`;
  };

  const handleSaveChild = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingChildId) {
      // Update existing child
      setChildren((prev) =>
        prev.map((child) =>
          child.id === editingChildId ? { ...currentChild, id: editingChildId } : child
        )
      );
      setEditingChildId(null);
    } else {
      // Add new child
      const newChild: Child = {
        ...currentChild,
        id: Date.now().toString(),
      };
      setChildren((prev) => [...prev, newChild]);
    }

    // Reset form
    setCurrentChild({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      grade: '',
      school: '',
    });
    setIsAddingChild(false);
  };

  const handleEditChild = (child: Child) => {
    setCurrentChild(child);
    setEditingChildId(child.id);
    setIsAddingChild(true);
  };

  const handleRemoveChild = (id: string) => {
    setChildren((prev) => prev.filter((child) => child.id !== id));
  };

  const handleAddAnother = () => {
    setIsAddingChild(true);
    setEditingChildId(null);
    setCurrentChild({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      grade: '',
      school: '',
    });
  };

  const handleNext = () => {
    if (children.length === 0) {
      alert('Please add at least one child');
      return;
    }
    localStorage.setItem('parentSignupStep4', JSON.stringify(children));
    // Navigate to completion or next step
    console.log('Registration complete!');
  };

  const handleBack = () => {
    navigate('/parent/signup/step3');
  };

  return (
    <ParentSignupLayout currentStep={4}>
      <div className="space-y-6">
        {/* Child Form */}
        {isAddingChild && (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
            <h2 className="text-[#58595B] mb-6">
              {editingChildId ? 'Edit Child Information' : `Child ${children.length + 1}`}
            </h2>

            <form onSubmit={handleSaveChild} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#58595B] mb-2">First Name</label>
                  <input
                    type="text"
                    value={currentChild.firstName}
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
                    value={currentChild.lastName}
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
                    value={currentChild.dateOfBirth}
                    onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#58595B] mb-2">Gender</label>
                  <CustomSelect
                    options={genderOptions}
                    value={currentChild.gender}
                    onChange={(value) => handleChange('gender', value)}
                    placeholder="Select gender"
                  />
                </div>
              </div>

              {/* Grade & School */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#58595B] mb-2">Grade</label>
                  <CustomSelect
                    options={gradeOptions}
                    value={currentChild.grade}
                    onChange={(value) => handleChange('grade', value)}
                    placeholder="Select grade"
                  />
                </div>

                <div>
                  <label className="block text-[#58595B] mb-2">School</label>
                  <input
                    type="text"
                    value={currentChild.school}
                    onChange={(e) => handleChange('school', e.target.value)}
                    placeholder="Enter school name"
                    className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Save Button */}
              <div className="flex gap-4">
                {children.length > 0 && (
                  <Button
                    type="button"
                    onClick={() => {
                      setIsAddingChild(false);
                      setEditingChildId(null);
                      setCurrentChild({
                        firstName: '',
                        lastName: '',
                        dateOfBirth: '',
                        gender: '',
                        grade: '',
                        school: '',
                      });
                    }}
                    variant="outline"
                    className="flex-1 py-3"
                  >
                    Cancel
                  </Button>
                )}
                <Button type="submit" className="flex-1 py-3">
                  {editingChildId ? 'Update Child' : 'Save Child'}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Children List */}
        {children.length > 0 && !isAddingChild && (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
            <h2 className="text-[#58595B] mb-6">Added Children</h2>

            <div className="space-y-4">
              {children.map((child, index) => (
                <div
                  key={child.id}
                  className="flex items-center justify-between p-4 border-2 border-[rgba(88,89,91,0.2)] rounded-lg"
                >
                  <div>
                    <p className="text-[#58595B]">
                      {index + 1}. {child.firstName} {child.lastName}
                    </p>
                    <p className="text-sm text-[#58595B]/70">
                      {calculateAge(child.dateOfBirth)} • {child.grade} • {child.school}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditChild(child)}
                      className="p-2 text-[#2F9CC5] hover:bg-[#2F9CC5]/10 rounded transition-all"
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleRemoveChild(child.id)}
                      className="p-2 text-[#F05A28] hover:bg-[#F05A28]/10 rounded transition-all"
                      title="Remove"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Another Child Button */}
            <Button
              onClick={handleAddAnother}
              variant="outline"
              className="w-full mt-6 py-3 flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              Add Another Child
            </Button>
          </div>
        )}

        {/* Navigation Actions */}
        {!isAddingChild && children.length > 0 && (
          <div className="flex gap-4">
            <Button onClick={handleBack} variant="outline" className="flex-1 py-3">
              Back
            </Button>
            <Button onClick={handleNext} className="flex-1 py-3">
              Complete Registration
            </Button>
          </div>
        )}

        {/* Back button when adding first child */}
        {isAddingChild && children.length === 0 && (
          <Button onClick={handleBack} variant="outline" className="w-full py-3">
            Back
          </Button>
        )}
      </div>
    </ParentSignupLayout>
  );
}
