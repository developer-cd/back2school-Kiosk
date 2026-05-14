import React from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Plus, Edit2, Eye, User } from 'lucide-react';

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  grade: string;
  school: string;
}

// Mock data
const mockChildren: Child[] = [
  {
    id: '1',
    firstName: 'Emma',
    lastName: 'Johnson',
    dateOfBirth: '2015-08-15',
    gender: 'Female',
    grade: '3rd Grade',
    school: 'Lincoln Elementary School',
  },
  {
    id: '2',
    firstName: 'Liam',
    lastName: 'Johnson',
    dateOfBirth: '2018-03-22',
    gender: 'Male',
    grade: 'Kindergarten',
    school: 'Lincoln Elementary School',
  },
  {
    id: '3',
    firstName: 'Sophia',
    lastName: 'Johnson',
    dateOfBirth: '2017-06-10',
    gender: 'Female',
    grade: '2nd Grade',
    school: 'Washington Elementary School',
  },
];

export default function MyChildren() {
  const navigate = useNavigate();

  const calculateAge = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[#58595B] mb-2">My Children</h2>
            <p className="text-[#58595B]/70">Manage your children's information</p>
          </div>
          <Button
            onClick={() => navigate('/parent/my-children/add')}
            className="flex items-center gap-2"
          >
            <Plus size={18} />
            Add Child
          </Button>
        </div>

        {/* Children List */}
        {mockChildren.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockChildren.map((child) => (
              <div
                key={child.id}
                className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 hover:border-[#2F9CC5]/50 transition-all"
              >
                {/* Child Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#2F9CC5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={32} className="text-[#2F9CC5]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#58595B] mb-1">
                      {child.firstName} {child.lastName}
                    </h3>
                    <p className="text-sm text-[#58595B]/70">
                      {calculateAge(child.dateOfBirth)} years old • {child.gender}
                    </p>
                  </div>
                </div>

                {/* Child Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#58595B]/70">Date of Birth</span>
                    <span className="text-sm text-[#58595B]">
                      {new Date(child.dateOfBirth).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#58595B]/70">Grade</span>
                    <span className="text-sm text-[#58595B]">{child.grade}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#58595B]/70">School</span>
                    <span className="text-sm text-[#58595B]">{child.school}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    onClick={() => navigate(`/parent/my-children/${child.id}`)}
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-2"
                  >
                    <Eye size={16} />
                    View Profile
                  </Button>
                  <Button
                    onClick={() => navigate(`/parent/my-children/${child.id}/edit`)}
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-2"
                  >
                    <Edit2 size={16} />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-12">
            <div className="text-center">
              <User size={64} className="text-[#58595B]/30 mx-auto mb-4" />
              <h3 className="text-[#58595B] mb-2">No Children Added</h3>
              <p className="text-[#58595B]/70 mb-6">
                Add your first child to get started with scheduling appointments
              </p>
              <Button
                onClick={() => navigate('/parent/my-children/add')}
                className="flex items-center gap-2 mx-auto"
              >
                <Plus size={18} />
                Add Child
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}