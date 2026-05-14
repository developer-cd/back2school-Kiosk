import React from 'react';
import { useNavigate } from 'react-router';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';

interface RoleCardProps {
  title: string;
  description: string;
  onClick: () => void;
}

function RoleCard({ title, description, onClick }: RoleCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full p-6 bg-white border-2 border-[rgba(88,89,91,0.2)] rounded-xl hover:border-[#F05A28] hover:shadow-[0_4px_16px_rgba(240,90,40,0.15)] transition-all duration-200 text-left group"
    >
      <h3 className="mb-2 text-[#58595B] group-hover:text-[#F05A28] transition-colors">
        {title}
      </h3>
      <p className="text-[#58595B]/70">{description}</p>
    </button>
  );
}

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-[0_8px_32px_rgba(88,89,91,0.12)] p-12">
          {/* Logo */}
          <div className="flex justify-center mb-12">
            <img src={logoImage} alt="Project LINK Logo" className="h-24 w-auto" />
          </div>

          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="mb-3 text-[#58595B]">Select Your Portal</h1>
            <p className="text-[#58595B]/70">Choose your role to continue</p>
          </div>

          {/* Role Cards */}
          <div className="space-y-4">
            <RoleCard
              title="Admin Panel"
              description="Manage system and operations"
              onClick={() => navigate('/admin/login')}
            />
            <RoleCard
              title="Staff Panel"
              description="Access staff tools and resources"
              onClick={() => navigate('/staff/login')}
            />
            <RoleCard
              title="Nurse Panel"
              description="Access appointment records and add comments"
              onClick={() => navigate('/nurse/login')}
            />
            <RoleCard
              title="Parent Panel"
              description="View and manage student information"
              onClick={() => navigate('/parent/login')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
