import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { CheckCircle } from 'lucide-react';

export default function ParentForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock send reset link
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
              <h1 className="text-[#58595B] mb-3">Email Sent!</h1>
              <p className="text-sm text-[#58595B]/70 mb-6">
                Check your email for a link to reset your password.
              </p>
              <Button onClick={() => navigate('/parent/login')} className="w-full py-3">
                Back to Login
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
        {/* Forgot Password Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logoImage} alt="Project LINK Logo" className="h-16 w-auto" />
          </div>

          <div className="text-center mb-8">
            <h1 className="text-[#58595B] mb-2">Forgot Password</h1>
            <p className="text-sm text-[#58595B]/70">Enter your email to reset your password</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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

            {/* Send Reset Link Button */}
            <Button type="submit" className="w-full py-3">
              Send Reset Link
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