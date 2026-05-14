import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { CheckCircle } from 'lucide-react';

export default function ParentResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    // Mock reset password
    setIsSubmitted(true);

    // Auto redirect after 3 seconds
    setTimeout(() => {
      navigate('/parent/login');
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Success Card */}
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto" />
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#8CC63F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={32} className="text-[#8CC63F]" />
              </div>
              <h1 className="text-[#58595B] mb-3">Password Reset!</h1>
              <p className="text-sm text-[#58595B]/70 mb-6">
                Your password has been successfully reset. You can now login with your new password.
              </p>
              <Button onClick={() => navigate('/parent/login')} className="w-full py-3">
                Go to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Reset Password Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto" />
          </div>

          <div className="text-center mb-8">
            <h1 className="text-[#58595B] mb-2">Reset Password</h1>
            <p className="text-sm text-[#58595B]/70">Create a new password</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="px-4 py-3 bg-[#F05A28]/10 border border-[#F05A28]/20 rounded-lg text-sm text-[#F05A28]">
                {error}
              </div>
            )}

            {/* New Password */}
            <div>
              <label className="block text-[#58595B] mb-2">New Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a new password"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[#58595B] mb-2">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your new password"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* Reset Password Button */}
            <Button type="submit" className="w-full py-3">
              Reset Password
            </Button>

            {/* Back to Login */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate('/parent/login')}
                className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
              >
                Back to Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}