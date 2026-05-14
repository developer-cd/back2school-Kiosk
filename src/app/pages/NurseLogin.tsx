import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { ArrowLeft } from 'lucide-react';

export default function NurseLogin() {
  const navigate = useNavigate();
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - navigate to nurse dashboard
    navigate('/nurse/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto" />
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          <div className="text-center mb-8">
            <h1 className="text-[#58595B] mb-2">Nurse Login</h1>
            <p className="text-sm text-[#58595B]/70">Access appointment records</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email or Phone */}
            <div>
              <label className="block text-[#58595B] mb-2">Email or Phone</label>
              <input
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                placeholder="Enter your email or phone"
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
                placeholder="Enter your password"
                className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all"
                required
              />
            </div>

            {/* Login Button */}
            <Button type="submit" className="w-full py-3">
              Login
            </Button>

            {/* Back to Role Selection */}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full flex items-center justify-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors py-3"
            >
              <ArrowLeft size={18} />
              <span>Back to Role Selection</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
