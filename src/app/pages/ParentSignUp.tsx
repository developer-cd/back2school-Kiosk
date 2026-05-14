import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

export default function ParentSignUp() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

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

    // Mock signup - navigate to verification
    navigate('/parent/verify');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto" />
        </div>

        {/* Sign Up Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <div className="text-center mb-8">
            <h1 className="text-[#58595B] mb-2">Create Account</h1>
            <p className="text-sm text-[#58595B]/70">Start your registration</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="px-4 py-3 bg-[#F05A28]/10 border border-[#F05A28]/20 rounded-lg text-sm text-[#F05A28]">
                {error}
              </div>
            )}

            {/* First Name */}
            <div>
              <label className="block text-[#58595B] mb-2">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter your first name"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-[#58595B] mb-2">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter your last name"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[#58595B] mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-[#58595B] mb-2">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[#58595B] mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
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
                placeholder="Confirm your password"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* Create Account Button */}
            <Button type="submit" className="w-full py-3">
              Create Account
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
