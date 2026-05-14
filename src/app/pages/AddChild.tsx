import React from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { UserPlus, ArrowLeft } from 'lucide-react';

export default function AddChild() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/parent/dashboard')}
          className="flex items-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        {/* Content Card */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-12">
          <div className="text-center max-w-2xl mx-auto">
            {/* Icon */}
            <div className="w-20 h-20 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <UserPlus size={40} className="text-[#2F9CC5]" />
            </div>

            {/* Title */}
            <h2 className="text-[#58595B] mb-4">Add Child Information</h2>

            {/* Instructions */}
            <p className="text-[#58595B] mb-6">
              You're about to add a new child to your account. This process will collect important information needed for clinic appointments and health records.
            </p>

            {/* Explanation */}
            <div className="bg-[#F5F5F5] rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-8 text-left">
              <h3 className="text-[#58595B] mb-4">What You'll Need:</h3>
              <ul className="space-y-2 text-[#58595B]">
                <li className="flex items-start gap-3">
                  <span className="text-[#2F9CC5] mt-1">•</span>
                  <span>Basic information (name, date of birth, gender)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#2F9CC5] mt-1">•</span>
                  <span>School and grade information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#2F9CC5] mt-1">•</span>
                  <span>Medical history and insurance details</span>
                </li>
              </ul>
            </div>

            {/* Time Estimate */}
            <p className="text-sm text-[#58595B]/70 mb-8">
              This should take approximately 5-10 minutes to complete.
            </p>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                type="button"
                onClick={() => navigate('/parent/dashboard')}
                variant="outline"
                className="flex-1 py-3"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={() => navigate('/parent/my-children/add/step1')}
                className="flex-1 py-3"
              >
                Continue
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
