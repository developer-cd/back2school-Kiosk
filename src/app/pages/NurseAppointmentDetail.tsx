import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { NurseDashboardLayout } from '../components/NurseDashboardLayout';
import { ArrowLeft, Calendar, MapPin, Clock, FileText, Download } from 'lucide-react';

interface Comment {
  id: string;
  text: string;
  dateTime: string;
}

interface UploadedFile {
  id: string;
  name: string;
  type: string;
}

export default function NurseAppointmentDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      text: 'Child has up-to-date immunization records. All vaccines are current.',
      dateTime: 'Jul 1, 2026 - 2:30 PM',
    },
    {
      id: '2',
      text: 'Reviewed previous medical history. No allergies reported.',
      dateTime: 'Jun 15, 2026 - 10:15 AM',
    },
  ]);

  // Mock appointment data
  const appointment = {
    childName: 'Emma Johnson',
    dateOfBirth: 'January 15, 2016',
    gender: 'Female',
    appointmentType: 'Physical Examination',
    dateTime: 'August 15, 2026 - 10:00 AM',
    location: 'Lincoln Elementary School',
    locationAddress: '123 School St, Tampa, FL 33601',
  };

  const uploadedFiles: UploadedFile[] = [
    { id: '1', name: 'Immunization_Record_2026.pdf', type: 'PDF' },
    { id: '2', name: 'Previous_Physical_Exam.pdf', type: 'PDF' },
  ];

  const handleSubmitComment = () => {
    if (commentText.trim()) {
      const newComment: Comment = {
        id: String(Date.now()),
        text: commentText,
        dateTime: new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }),
      };
      setComments([newComment, ...comments]);
      setCommentText('');
    }
  };

  return (
    <NurseDashboardLayout title="Appointment Details">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/nurse/appointments')}
          className="flex items-center gap-2 text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Appointments</span>
        </button>
      </div>

      <div className="space-y-6">
        {/* Child Information */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <h3 className="text-sm text-[#58595B]/70 uppercase tracking-wider mb-4">
            Child Information
          </h3>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Child Name</p>
              <p className="text-[#58595B]">{appointment.childName}</p>
            </div>
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Date of Birth</p>
              <p className="text-[#58595B]">{appointment.dateOfBirth}</p>
            </div>
            <div>
              <p className="text-sm text-[#58595B]/70 mb-1">Gender</p>
              <p className="text-[#58595B]">{appointment.gender}</p>
            </div>
          </div>
        </div>

        {/* Appointment Details */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <h3 className="text-sm text-[#58595B]/70 uppercase tracking-wider mb-4">
            Appointment Details
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <FileText size={20} className="text-[#2F9CC5]" />
              <div>
                <p className="text-sm text-[#58595B]/70">Appointment Type</p>
                <p className="text-[#58595B]">{appointment.appointmentType}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar size={20} className="text-[#2F9CC5]" />
              <div>
                <p className="text-sm text-[#58595B]/70">Date & Time</p>
                <p className="text-[#58595B]">{appointment.dateTime}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-[#2F9CC5] mt-1" />
              <div>
                <p className="text-sm text-[#58595B]/70">Location</p>
                <p className="text-[#58595B]">{appointment.location}</p>
                <p className="text-sm text-[#58595B]/70">{appointment.locationAddress}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Uploaded Records */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <h3 className="text-sm text-[#58595B]/70 uppercase tracking-wider mb-4">
            Uploaded Records
          </h3>
          <div className="space-y-3">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <FileText size={20} className="text-[#2F9CC5]" />
                  <div>
                    <p className="text-[#58595B]">{file.name}</p>
                    <p className="text-xs text-[#58595B]/70">{file.type}</p>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-[#2F9CC5] hover:bg-white rounded-lg transition-colors">
                  <Download size={16} />
                  <span className="text-sm">View/Download</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Add Comment */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <h3 className="text-[#58595B] mb-4">Add Comment</h3>
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write note about immunization or records..."
            className="w-full px-4 py-3 border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5] focus:ring-2 focus:ring-[#2F9CC5]/20 transition-all min-h-[120px] resize-y"
            rows={4}
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleSubmitComment}
              disabled={!commentText.trim()}
              className="px-6 py-3 bg-[#2F9CC5] text-white rounded-lg hover:bg-[#1F6FA9] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Comment
            </button>
          </div>
        </div>

        {/* Comments History */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <h3 className="text-[#58595B] mb-4">Comments History</h3>
          {comments.length > 0 ? (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-4 bg-[#F5F5F5] rounded-lg border-l-4 border-[#2F9CC5]"
                >
                  <p className="text-[#58595B] mb-2">{comment.text}</p>
                  <p className="text-xs text-[#58595B]/70">{comment.dateTime}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[#58595B]/70 text-center py-4">No comments yet</p>
          )}
        </div>
      </div>
    </NurseDashboardLayout>
  );
}
