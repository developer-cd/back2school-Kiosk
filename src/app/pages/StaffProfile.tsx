import React, { useState } from 'react';
import { StaffDashboardLayout } from '../components/StaffDashboardLayout';
import { User, Mail, Phone, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function StaffProfile() {
  const navigate = useNavigate();
  const [isEditMode, setIsEditMode] = useState(false);

  const [profileData, setProfileData] = useState({
    name: 'Staff Member',
    email: 'staff@projectlink.com',
    phone: '(813) 555-0200',
    role: 'Staff',
  });

  const handleSaveProfile = () => {
    console.log('Saving profile:', profileData);
    setIsEditMode(false);
  };

  return (
    <StaffDashboardLayout title="My Profile">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/staff/dashboard')}
          className="flex items-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-[#8CC63F] rounded-full flex items-center justify-center mb-4">
                <User size={40} className="text-white" />
              </div>
              <h2 className="text-[#58595B] mb-1">{profileData.name}</h2>
              <p className="text-sm text-[#58595B]/70 mb-4">{profileData.role}</p>
              <div className="w-full pt-4 border-t border-[rgba(88,89,91,0.1)]">
                <p className="text-xs text-[#58595B]/70 mb-1">Email</p>
                <p className="text-sm text-[#58595B] mb-3">{profileData.email}</p>
                <p className="text-xs text-[#58595B]/70 mb-1">Phone</p>
                <p className="text-sm text-[#58595B]">{profileData.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Information */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#58595B]">Profile Information</h3>
              {!isEditMode && (
                <button
                  onClick={() => setIsEditMode(true)}
                  className="px-4 py-2 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors"
                >
                  Edit Profile
                </button>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm text-[#58595B]/70 mb-2">
                  Full Name <span className="text-[#F05A28]">*</span>
                </label>
                <div className="flex items-center gap-3">
                  <User size={20} className="text-[#58595B]/50" />
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    disabled={!isEditMode}
                    className="flex-1 px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors disabled:bg-[#F5F5F5] disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-[#58595B]/70 mb-2">
                  Email Address <span className="text-[#F05A28]">*</span>
                </label>
                <div className="flex items-center gap-3">
                  <Mail size={20} className="text-[#58595B]/50" />
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    disabled={!isEditMode}
                    className="flex-1 px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors disabled:bg-[#F5F5F5] disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-[#58595B]/70 mb-2">
                  Phone Number <span className="text-[#F05A28]">*</span>
                </label>
                <div className="flex items-center gap-3">
                  <Phone size={20} className="text-[#58595B]/50" />
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    disabled={!isEditMode}
                    className="flex-1 px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors disabled:bg-[#F5F5F5] disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {isEditMode && (
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleSaveProfile}
                    className="flex-1 px-6 py-3 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setIsEditMode(false)}
                    className="flex-1 px-6 py-3 border-2 border-[#58595B] text-[#58595B] rounded-lg hover:bg-[#F5F5F5] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {!isEditMode && (
                <div className="pt-4 border-t border-[rgba(88,89,91,0.1)]">
                  <p className="text-sm text-[#58595B]/70">
                    To change your password, please contact your administrator.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </StaffDashboardLayout>
  );
}
