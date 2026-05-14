import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { User, Mail, Phone, Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function AdminProfile() {
  const navigate = useNavigate();
  const [isEditMode, setIsEditMode] = useState(false);
  const [isPasswordMode, setIsPasswordMode] = useState(false);

  const [profileData, setProfileData] = useState({
    name: 'Admin User',
    email: 'admin@projectlink.com',
    phone: '(813) 555-0100',
    role: 'Administrator',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSaveProfile = () => {
    console.log('Saving profile:', profileData);
    setIsEditMode(false);
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    console.log('Changing password');
    setIsPasswordMode(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <DashboardLayout title="My Profile">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/dashboard')}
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
              <div className="w-24 h-24 bg-[#1F6FA9] rounded-full flex items-center justify-center mb-4">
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
              {!isEditMode && !isPasswordMode && (
                <button
                  onClick={() => setIsEditMode(true)}
                  className="px-4 py-2 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {!isPasswordMode ? (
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
                    <button
                      onClick={() => setIsPasswordMode(true)}
                      className="flex items-center gap-2 px-4 py-2 text-[#F05A28] hover:bg-[#F05A28]/10 rounded-lg transition-colors"
                    >
                      <Lock size={18} />
                      <span>Change Password</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-[#58595B]/70 mb-2">
                    Current Password <span className="text-[#F05A28]">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, currentPassword: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#58595B]/70 mb-2">
                    New Password <span className="text-[#F05A28]">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, newPassword: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#58595B]/70 mb-2">
                    Confirm New Password <span className="text-[#F05A28]">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] focus:outline-none focus:border-[#2F9CC5] transition-colors"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleChangePassword}
                    className="flex-1 px-6 py-3 bg-[#F05A28] text-white rounded-lg hover:bg-[#F05A28]/90 transition-colors"
                  >
                    Update Password
                  </button>
                  <button
                    onClick={() => {
                      setIsPasswordMode(false);
                      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                    }}
                    className="flex-1 px-6 py-3 border-2 border-[#58595B] text-[#58595B] rounded-lg hover:bg-[#F5F5F5] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
