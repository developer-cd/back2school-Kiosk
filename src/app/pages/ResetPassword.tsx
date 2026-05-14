import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { FormCard } from '../components/FormCard';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

export default function ResetPassword() {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Handle password reset logic here
    console.log('Password updated');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-[0_8px_32px_rgba(88,89,91,0.12)] p-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt="Project LINK Logo" className="h-20 w-auto" />
          </div>

          <div className="mb-8">
            <h1 className="mb-2 text-[#58595B]">Reset Password</h1>
            <p className="text-[#58595B]/70">Create a new password</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FormInput
              label="New Password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
            />

            <FormInput
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              error={error}
              required
            />

            <div className="space-y-3">
              <Button type="submit" className="w-full">
                Update Password
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => navigate('/admin/login')}
              >
                Back to Login
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}