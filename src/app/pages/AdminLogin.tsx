import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { FormCard } from '../components/FormCard';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login:', { email, password });
    // Redirect to dashboard after successful login
    navigate('/admin/dashboard');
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
            <h1 className="mb-2 text-[#58595B]">Admin Login</h1>
            <p className="text-[#58595B]/70">Access the system dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FormInput
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />

            <FormInput
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => navigate('/admin/forgot-password')}
                className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            <div className="space-y-3">
              <Button type="submit" className="w-full">
                Login
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => navigate('/')}
              >
                Back to Role Selection
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}