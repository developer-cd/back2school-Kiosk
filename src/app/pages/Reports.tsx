import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { CustomSelect } from '../components/CustomSelect';
import { Download, Calendar } from 'lucide-react';

type ReportTab = 'pre-clinic' | 'rosters' | 'daily' | 'operations' | 'final';

// Global Filter Options
const clinicOptions = [
  { value: 'all', label: 'All Locations' },
  { value: 'north-tampa', label: 'North Tampa - Pizzo K-8 School' },
  { value: 'plant-city', label: 'Plant City - Swindle Medical Center' },
  { value: 'ruskin', label: 'Ruskin - Lennard High School' },
];

const timeSlotOptions = [
  { value: 'all', label: 'All Slots' },
  { value: '9am', label: '9:00 AM' },
  { value: '10am', label: '10:00 AM' },
  { value: '11am', label: '11:00 AM' },
  { value: '12pm', label: '12:00 PM' },
];

const serviceTypeOptions = [
  { value: 'all', label: 'All Service Types' },
  { value: 'physical', label: 'School Physical Only' },
  { value: 'immunization', label: 'Immunization, vitals, bundle only' },
  { value: 'sports', label: 'Sports Physical' },
];

const insuranceTypeOptions = [
  { value: 'all', label: 'All Insurance Types' },
  { value: 'medicaid', label: 'Medicaid' },
  { value: 'florida-kidcare', label: 'Florida KidCare' },
  { value: 'no-coverage', label: 'No Healthcare Coverage' },
];

const registrationSourceOptions = [
  { value: 'all', label: 'All Sources' },
  { value: 'online', label: 'Online Registration' },
  { value: 'kiosk', label: 'Kiosk Registration' },
  { value: 'phone', label: 'Phone Registration' },
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState<ReportTab>('pre-clinic');

  // Global Filters State
  const [clinic, setClinic] = useState('all');
  const [clinicDate, setClinicDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('all');
  const [serviceType, setServiceType] = useState('all');
  const [insuranceType, setInsuranceType] = useState('all');
  const [registrationSource, setRegistrationSource] = useState('all');

  const handleExportReport = (reportName: string) => {
    console.log(`Exporting ${reportName}...`);
  };

  // PRE-CLINIC TAB
  const renderPreClinicTab = () => {
    return (
      <div className="space-y-6">
        {/* REPORT 1: Shot Record Review Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Shot Record Review Report</h3>
            <button
              onClick={() => handleExportReport('Shot Record Review Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <CustomSelect
                options={[
                  { value: 'all', label: 'Uploaded Shot Record Yes/No' },
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Uploaded Shot Record Yes/No"
              />
              <CustomSelect
                options={[
                  { value: 'all', label: 'Vaccine Status' },
                  { value: 'complete', label: 'Complete' },
                  { value: 'incomplete', label: 'Incomplete' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Vaccine Status"
              />
              <CustomSelect
                options={[
                  { value: 'all', label: 'DH-680 Status' },
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="DH-680 Status"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Child Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Date of Birth</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Parent Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Parent Phone</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Parent Email</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Clinic Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Clinic Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Appointment Time</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Assigned Service Type</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">New to HCHC/PS/Chapter</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Vaccine Status</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">DH-680 Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">2015-08-15</td>
                  <td className="py-3 pr-4 text-[#58595B]">John Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">(813) 555-1234</td>
                  <td className="py-3 pr-4 text-[#58595B]">john.doe@email.com</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa - Pizzo K-8 School</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">School Physical Only</td>
                  <td className="py-3 pr-4 text-[#58595B]">Yes</td>
                  <td className="py-3 pr-4 text-[#58595B]">Complete</td>
                  <td className="py-3 text-[#58595B]">Yes</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Carlos Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">2014-03-22</td>
                  <td className="py-3 pr-4 text-[#58595B]">Maria Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">(813) 555-5678</td>
                  <td className="py-3 pr-4 text-[#58595B]">maria.garcia@email.com</td>
                  <td className="py-3 pr-4 text-[#58595B]">Plant City - Swindle Medical Center</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">10:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">Immunization, vitals, bundle only</td>
                  <td className="py-3 pr-4 text-[#58595B]">No</td>
                  <td className="py-3 pr-4 text-[#58595B]">Incomplete</td>
                  <td className="py-3 text-[#58595B]">No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 2: Nurse Review Priority Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Nurse Review Priority Report</h3>
            <button
              onClick={() => handleExportReport('Nurse Review Priority Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CustomSelect
                options={[
                  { value: 'all', label: 'Not Sure Response' },
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Not Sure Response"
              />
              <CustomSelect
                options={[
                  { value: 'all', label: 'Uploaded Shot Record Yes/No' },
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Uploaded Shot Record Yes/No"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Child Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Clinic Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Appointment Time</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Assigned Service Type</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Master Status</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">No Show</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">IM Volunteer Spot Booking</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">New Patient Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-06-15</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa - Pizzo K-8 School</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">School Physical Only</td>
                  <td className="py-3 pr-4 text-[#58595B]">Confirmed</td>
                  <td className="py-3 pr-4 text-[#58595B]">No</td>
                  <td className="py-3 pr-4 text-[#58595B]">Yes</td>
                  <td className="py-3 text-[#58595B]">New</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Carlos Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-06-18</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">Plant City - Swindle Medical Center</td>
                  <td className="py-3 pr-4 text-[#58595B]">10:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">Immunization, vitals, bundle only</td>
                  <td className="py-3 pr-4 text-[#58595B]">Pending</td>
                  <td className="py-3 pr-4 text-[#58595B]">No</td>
                  <td className="py-3 pr-4 text-[#58595B]">No</td>
                  <td className="py-3 text-[#58595B]">Returning</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 3: Records Maintenance Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Records Maintenance Report</h3>
            <button
              onClick={() => handleExportReport('Records Maintenance Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CustomSelect
                options={[
                  { value: 'all', label: 'DH-680 Status' },
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="DH-680 Status"
              />
              <CustomSelect
                options={[
                  { value: 'all', label: 'Uploaded Record Yes/No' },
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Uploaded Record Yes/No"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Child Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Clinic Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Appointment Time</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">No SHM Status</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Uploaded Records Status</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Master Status</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Name Records Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-06-15</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">Yes</td>
                  <td className="py-3 pr-4 text-[#58595B]">Pending</td>
                  <td className="py-3 pr-4 text-[#58595B]">Confirmed</td>
                  <td className="py-3 text-[#58595B]">Pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 4: Same Day Physical Override Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Same Day Physical Override Report</h3>
            <button
              onClick={() => handleExportReport('Same Day Physical Override Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <CustomSelect
                options={clinicOptions}
                value="all"
                onChange={() => {}}
                placeholder="Location"
              />
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <CustomSelect
                options={timeSlotOptions}
                value="all"
                onChange={() => {}}
                placeholder="Time Slot"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Child Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Appointment Time</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Clinic Location</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 text-[#58595B]">North Tampa - Pizzo K-8 School</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // ROSTERS TAB
  const renderRostersTab = () => {
    return (
      <div className="space-y-6">
        {/* REPORT 1: Appointment Roster */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Appointment Roster</h3>
            <button
              onClick={() => handleExportReport('Appointment Roster')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <p className="text-xs text-[#58595B]/60">Filters are applied via the Global Filters box</p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Parent Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Child Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">DOB</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Time</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Service Type</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Insurance</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Language</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">John Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">2015-08-15</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa - Pizzo K-8 School</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">School Physical Only</td>
                  <td className="py-3 pr-4 text-[#58595B]">Medicaid</td>
                  <td className="py-3 text-[#58595B]">English</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Maria Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">Carlos Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">2014-03-22</td>
                  <td className="py-3 pr-4 text-[#58595B]">Plant City - Swindle Medical Center</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">10:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">Immunization, vitals, bundle only</td>
                  <td className="py-3 pr-4 text-[#58595B]">Florida KidCare</td>
                  <td className="py-3 text-[#58595B]">Spanish</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 2: Check-in Backup Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Check-in Backup Report</h3>
            <button
              onClick={() => handleExportReport('Check-in Backup Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name"
                className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
              />
              <input
                type="text"
                placeholder="Last name"
                className="w-full px-4 py-2 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Confirmation #</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Parent Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Child Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">DOB</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Time</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Service Type</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Checked In Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">APT-2026-001</td>
                  <td className="py-3 pr-4 text-[#58595B]">John Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">2015-08-15</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa - Pizzo K-8 School</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">School Physical Only</td>
                  <td className="py-3 text-[#58595B]">Checked In</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">APT-2026-002</td>
                  <td className="py-3 pr-4 text-[#58595B]">Maria Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">Carlos Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">2014-03-22</td>
                  <td className="py-3 pr-4 text-[#58595B]">Plant City - Swindle Medical Center</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">10:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">Immunization, vitals, bundle only</td>
                  <td className="py-3 text-[#58595B]">Not Checked In</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 3: Service Work Queue */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Service Work Queue</h3>
            <button
              onClick={() => handleExportReport('Service Work Queue')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <p className="text-xs text-[#58595B]/60">Filters are applied via the Global Filters box</p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Count</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">DOB</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Appointment Time</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Primary Service Type</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Checked In Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">15</td>
                  <td className="py-3 pr-4 text-[#58595B]">2015-08-15</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">School Physical Only</td>
                  <td className="py-3 text-[#58595B]">Checked In</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">12</td>
                  <td className="py-3 pr-4 text-[#58595B]">2014-03-22</td>
                  <td className="py-3 pr-4 text-[#58595B]">10:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">Immunization, vitals, bundle only</td>
                  <td className="py-3 text-[#58595B]">Not Checked In</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 4: Translation / Language Assistance Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Translation / Language Assistance Report</h3>
            <button
              onClick={() => handleExportReport('Translation / Language Assistance Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
              <CustomSelect
                options={[
                  { value: 'all', label: 'Translation requested (Yes/No)' },
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Translation requested (Yes/No)"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Clinic Event</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Child Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Appointment Time</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Preferred Language</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Translation Requested</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa - Pizzo K-8 School - 2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa - Pizzo K-8 School</td>
                  <td className="py-3 pr-4 text-[#58595B]">English</td>
                  <td className="py-3 text-[#58595B]">No</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Plant City - Swindle Medical Center - 2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">Carlos Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">10:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">Plant City - Swindle Medical Center</td>
                  <td className="py-3 pr-4 text-[#58595B]">Spanish</td>
                  <td className="py-3 text-[#58595B]">Yes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // DAILY TAB
  const renderDailyTab = () => {
    return (
      <div className="space-y-6">
        {/* REPORT 1: Time Slot Arrival Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Time Slot Arrival Report</h3>
            <button
              onClick={() => handleExportReport('Time Slot Arrival Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <p className="text-xs text-[#58595B]/60">Filters are applied via the Global Filters box</p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Time Slot</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Scheduled</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Checked In</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Not Checked In</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Who Served</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Late Serve</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa - Pizzo K-8 School</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">45</td>
                  <td className="py-3 pr-4 text-[#58595B]">38</td>
                  <td className="py-3 pr-4 text-[#58595B]">7</td>
                  <td className="py-3 pr-4 text-[#58595B]">35</td>
                  <td className="py-3 text-[#58595B]">3</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Plant City - Swindle Medical Center</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">10:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">50</td>
                  <td className="py-3 pr-4 text-[#58595B]">42</td>
                  <td className="py-3 pr-4 text-[#58595B]">8</td>
                  <td className="py-3 pr-4 text-[#58595B]">40</td>
                  <td className="py-3 text-[#58595B]">2</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 2: Daily Clinic Summary */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Daily Clinic Summary</h3>
            <button
              onClick={() => handleExportReport('Daily Clinic Summary')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Scheduled</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Confirmed Checked In</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Checked In</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">No Shows</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Cancellations</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Registered Same Day</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Service Time Totals</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Revenue Collected</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Work Activity</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">145</td>
                  <td className="py-3 pr-4 text-[#58595B]">120</td>
                  <td className="py-3 pr-4 text-[#58595B]">118</td>
                  <td className="py-3 pr-4 text-[#58595B]">15</td>
                  <td className="py-3 pr-4 text-[#58595B]">10</td>
                  <td className="py-3 pr-4 text-[#58595B]">5</td>
                  <td className="py-3 pr-4 text-[#58595B]">350 hrs</td>
                  <td className="py-3 pr-4 text-[#58595B]">$2,400</td>
                  <td className="py-3 text-[#58595B]">95 tasks completed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 3: Daily Demographic Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Daily Demographic Report</h3>
            <button
              onClick={() => handleExportReport('Daily Demographic Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <CustomSelect
                options={[
                  { value: 'all', label: 'Race/Ethnicity' },
                  { value: 'hispanic', label: 'Hispanic/Latino' },
                  { value: 'white', label: 'White' },
                  { value: 'black', label: 'Black/African American' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Race/Ethnicity"
              />
              <CustomSelect
                options={insuranceTypeOptions}
                value="all"
                onChange={() => {}}
                placeholder="Insurance Type"
              />
              <CustomSelect
                options={[
                  { value: 'all', label: 'School type' },
                  { value: 'public', label: 'Public' },
                  { value: 'charter', label: 'Charter' },
                  { value: 'private', label: 'Private' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="School type"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Race/Ethnicity</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Zip</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">School Type</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Grade</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Insurance</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Language</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Translation Requested</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Hispanic/Latino</td>
                  <td className="py-3 pr-4 text-[#58595B]">33610</td>
                  <td className="py-3 pr-4 text-[#58595B]">Public</td>
                  <td className="py-3 pr-4 text-[#58595B]">3rd Grade</td>
                  <td className="py-3 pr-4 text-[#58595B]">Medicaid</td>
                  <td className="py-3 pr-4 text-[#58595B]">Spanish</td>
                  <td className="py-3 text-[#58595B]">Yes</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">White</td>
                  <td className="py-3 pr-4 text-[#58595B]">33511</td>
                  <td className="py-3 pr-4 text-[#58595B]">Charter</td>
                  <td className="py-3 pr-4 text-[#58595B]">Kindergarten</td>
                  <td className="py-3 pr-4 text-[#58595B]">Florida KidCare</td>
                  <td className="py-3 pr-4 text-[#58595B]">English</td>
                  <td className="py-3 text-[#58595B]">No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 4: Daily Financial Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Daily Financial Report</h3>
            <button
              onClick={() => handleExportReport('Daily Financial Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CustomSelect
                options={[
                  { value: 'all', label: 'Payment method' },
                  { value: 'credit', label: 'Credit Card' },
                  { value: 'cash', label: 'Cash' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Payment method"
              />
              <CustomSelect
                options={[
                  { value: 'all', label: 'Payment status' },
                  { value: 'paid', label: 'Paid' },
                  { value: 'pending', label: 'Pending' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Payment status"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Accounts Charged</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Revenue Collected</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Payment Method</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Additional Fees (Mail Form Processing)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">145</td>
                  <td className="py-3 pr-4 text-[#58595B]">$2,900</td>
                  <td className="py-3 pr-4 text-[#58595B]">Credit Card</td>
                  <td className="py-3 text-[#58595B]">$150</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">89</td>
                  <td className="py-3 pr-4 text-[#58595B]">$1,780</td>
                  <td className="py-3 pr-4 text-[#58595B]">Cash</td>
                  <td className="py-3 text-[#58595B]">$50</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 5: Daily Exception Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Daily Exception Report</h3>
            <button
              onClick={() => handleExportReport('Daily Exception Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CustomSelect
                options={[
                  { value: 'all', label: 'Exception' },
                  { value: 'type1', label: 'Exception Type 1' },
                  { value: 'type2', label: 'Exception Type 2' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Exception"
              />
              <div className="relative">
                <input
                  type="text"
                  placeholder="Clinic Date mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Exception/Registration Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 text-[#58595B]">Parent requested special accommodation for wheelchair access</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 text-[#58595B]">Child has severe allergy to latex - noted in medical record</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 text-[#58595B]">Registration completed by phone due to technical issues online</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // OPERATIONS TAB
  const renderOperationsTab = () => {
    return (
      <div className="space-y-6">
        {/* REPORT 1: Session to Date Operational Dashboard */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Session to Date Operational Dashboard</h3>
            <button
              onClick={() => handleExportReport('Session to Date Operational Dashboard')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range start mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range end mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Count</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Registered/Not Completed</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">No Shows</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Cancellations</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Service Totals</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Utilization by Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Utilization by Slot</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Work Totals</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Revenue Totals</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">325</td>
                  <td className="py-3 pr-4 text-[#58595B]">45</td>
                  <td className="py-3 pr-4 text-[#58595B]">28</td>
                  <td className="py-3 pr-4 text-[#58595B]">15</td>
                  <td className="py-3 pr-4 text-[#58595B]">Physical: 180, Immunization: 145</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa: 125, Plant City: 110, Ruskin: 90</td>
                  <td className="py-3 pr-4 text-[#58595B]">9AM: 95, 10AM: 85, 11AM: 75, 12PM: 70</td>
                  <td className="py-3 pr-4 text-[#58595B]">850 hours</td>
                  <td className="py-3 text-[#58595B]">$6,500</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 2: Appointment Utilization Percentage by Slot Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Appointment Utilization Percentage by Slot Report</h3>
            <button
              onClick={() => handleExportReport('Appointment Utilization Percentage by Slot Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range start mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range end mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <CustomSelect
                options={clinicOptions}
                value="all"
                onChange={() => {}}
                placeholder="Location"
              />
              <CustomSelect
                options={timeSlotOptions}
                value="all"
                onChange={() => {}}
                placeholder="Time slot"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Clinic Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Clinic Date</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Time Slot</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Slot Capacity</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Booked Count</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Confirmed Count</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">No-Shows Count</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Utilization Percentage</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa - Pizzo K-8 School</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">50</td>
                  <td className="py-3 pr-4 text-[#58595B]">48</td>
                  <td className="py-3 pr-4 text-[#58595B]">45</td>
                  <td className="py-3 pr-4 text-[#58595B]">3</td>
                  <td className="py-3 text-[#58595B]">90%</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Plant City - Swindle Medical Center</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">10:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">50</td>
                  <td className="py-3 pr-4 text-[#58595B]">45</td>
                  <td className="py-3 pr-4 text-[#58595B]">42</td>
                  <td className="py-3 pr-4 text-[#58595B]">3</td>
                  <td className="py-3 text-[#58595B]">84%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 3: Abandonment Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Abandonment Report</h3>
            <button
              onClick={() => handleExportReport('Abandonment Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range start mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range end mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <CustomSelect
                options={clinicOptions}
                value="all"
                onChange={() => {}}
                placeholder="Location"
              />
              <CustomSelect
                options={registrationSourceOptions}
                value="all"
                onChange={() => {}}
                placeholder="Registration Source"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Registration Completed</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Abandoned Registrations</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Abandonment Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">285</td>
                  <td className="py-3 pr-4 text-[#58595B]">42</td>
                  <td className="py-3 text-[#58595B]">12.8%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 4: Reschedule Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Reschedule Report</h3>
            <button
              onClick={() => handleExportReport('Reschedule Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range start mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range end mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Rescheduled Before and Opted Out</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Rescheduled After and Without New</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">18</td>
                  <td className="py-3 text-[#58595B]">25</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // FINAL TAB
  const renderFinalTab = () => {
    return (
      <div className="space-y-6">
        {/* REPORT 1: Final Registrant Summary Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Final Registrant Summary Report</h3>
            <button
              onClick={() => handleExportReport('Final Registrant Summary Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range start mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range end mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <CustomSelect
                options={clinicOptions}
                value="all"
                onChange={() => {}}
                placeholder="Location"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Count</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Served</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Confirmed Booked</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Completed</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Clinic Hours</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Totals by Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Unique by Area</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Cancellation Rate</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Utilization Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">425</td>
                  <td className="py-3 pr-4 text-[#58595B]">385</td>
                  <td className="py-3 pr-4 text-[#58595B]">410</td>
                  <td className="py-3 pr-4 text-[#58595B]">380</td>
                  <td className="py-3 pr-4 text-[#58595B]">96 hours</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa: 145, Plant City: 125, Ruskin: 115</td>
                  <td className="py-3 pr-4 text-[#58595B]">Hillsborough: 285, Polk: 85, Manatee: 55</td>
                  <td className="py-3 pr-4 text-[#58595B]">7.3%</td>
                  <td className="py-3 text-[#58595B]">89.5%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 2: Final Demographic Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Final Demographic Report</h3>
            <button
              onClick={() => handleExportReport('Final Demographic Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range start mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range end mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <CustomSelect
                options={[
                  { value: 'all', label: 'Race/Ethnicity' },
                  { value: 'hispanic', label: 'Hispanic/Latino' },
                  { value: 'white', label: 'White' },
                  { value: 'black', label: 'Black/African American' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="Race/Ethnicity"
              />
              <CustomSelect
                options={insuranceTypeOptions}
                value="all"
                onChange={() => {}}
                placeholder="Insurance Type"
              />
              <CustomSelect
                options={[
                  { value: 'all', label: 'School type' },
                  { value: 'public', label: 'Public' },
                  { value: 'charter', label: 'Charter' },
                  { value: 'private', label: 'Private' },
                ]}
                value="all"
                onChange={() => {}}
                placeholder="School type"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">By Ethnicity/Race/Origin</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Zip Demographics</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">School Type Demographics</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Grade Distribution</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Insurance Distribution</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Language Preference Distribution</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Translation Requests</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Hispanic/Latino: 185, White: 145, Black/African American: 65, Other: 30</td>
                  <td className="py-3 pr-4 text-[#58595B]">33610: 95, 33511: 78, 33569: 62, Other: 190</td>
                  <td className="py-3 pr-4 text-[#58595B]">Public: 285, Charter: 95, Private: 45</td>
                  <td className="py-3 pr-4 text-[#58595B]">K: 85, 1st: 75, 2nd: 68, 3rd: 82, 4th: 55, 5th+: 60</td>
                  <td className="py-3 pr-4 text-[#58595B]">Medicaid: 285, Florida KidCare: 105, No Coverage: 35</td>
                  <td className="py-3 pr-4 text-[#58595B]">English: 285, Spanish: 115, Other: 25</td>
                  <td className="py-3 text-[#58595B]">95 requests</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 3: Final Revenue Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Final Revenue Report</h3>
            <button
              onClick={() => handleExportReport('Final Revenue Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range start mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range end mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Total Registrants for Revenue</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Revenue by Location</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Revenue by Slot</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Revenue by Payment Method, Unit Breakdown for Totals</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">385</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa: $2,800, Plant City: $2,400, Ruskin: $2,100</td>
                  <td className="py-3 pr-4 text-[#58595B]">9AM: $1,900, 10AM: $1,800, 11AM: $1,650, 12PM: $1,950</td>
                  <td className="py-3 text-[#58595B]">Credit Card: $5,200 (260 units), Cash: $2,100 (125 units)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 4: Registration Timing Report */}
        <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#58595B]">Registration Timing Report</h3>
            <button
              onClick={() => handleExportReport('Registration Timing Report')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors"
            >
              Export
            </button>
          </div>

          {/* Report Filters */}
          <div className="mb-6">
            <p className="text-sm text-[#58595B]/70 mb-3">Report Filters</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range start mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Date range end mm/dd/yyyy"
                  className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(88,89,91,0.2)]">
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Parent Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Child Name</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 pr-4 uppercase">Appointment Number</th>
                  <th className="text-left text-xs text-[#58595B]/70 pb-3 uppercase">Days Between Registration and Clinic</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">John Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">APT-2026-001</td>
                  <td className="py-3 text-[#58595B]">18 days</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Maria Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">Carlos Garcia</td>
                  <td className="py-3 pr-4 text-[#58595B]">APT-2026-002</td>
                  <td className="py-3 text-[#58595B]">15 days</td>
                </tr>
                <tr className="border-b border-[rgba(88,89,91,0.1)]">
                  <td className="py-3 pr-4 text-[#58595B]">Sarah Johnson</td>
                  <td className="py-3 pr-4 text-[#58595B]">Michael Johnson</td>
                  <td className="py-3 pr-4 text-[#58595B]">APT-2026-003</td>
                  <td className="py-3 text-[#58595B]">22 days</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <DashboardLayout title="Reports">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[#58595B] mb-1">Admin Reports</h1>
          <p className="text-sm text-[#58595B]/70">
            Access and analyze reports with multiple data views
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors">
          <Download size={16} />
          Export All Reports
        </button>
      </div>

      {/* Global Filters */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] p-6 mb-6">
        <p className="text-sm text-[#58595B]/70 mb-4 uppercase">Global Filters</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-[#58595B]/70 mb-2">Clinic</label>
            <CustomSelect
              options={clinicOptions}
              value={clinic}
              onChange={setClinic}
              placeholder="All Locations"
            />
          </div>
          <div>
            <label className="block text-xs text-[#58595B]/70 mb-2">Clinic Date</label>
            <div className="relative">
              <input
                type="text"
                value={clinicDate}
                onChange={(e) => setClinicDate(e.target.value)}
                placeholder="mm/dd/yyyy"
                className="w-full px-4 py-2 pr-10 border border-[rgba(88,89,91,0.2)] rounded-lg bg-white text-[#58595B] placeholder:text-[#58595B]/40 focus:outline-none focus:border-[#2F9CC5]"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595B]/40" size={16} />
            </div>
          </div>
          <div>
            <label className="block text-xs text-[#58595B]/70 mb-2">Time Slot</label>
            <CustomSelect
              options={timeSlotOptions}
              value={timeSlot}
              onChange={setTimeSlot}
              placeholder="All Slots"
            />
          </div>
          <div>
            <label className="block text-xs text-[#58595B]/70 mb-2">Service Type</label>
            <CustomSelect
              options={serviceTypeOptions}
              value={serviceType}
              onChange={setServiceType}
              placeholder="All Service Types"
            />
          </div>
          <div>
            <label className="block text-xs text-[#58595B]/70 mb-2">Insurance Type</label>
            <CustomSelect
              options={insuranceTypeOptions}
              value={insuranceType}
              onChange={setInsuranceType}
              placeholder="All Insurance Types"
            />
          </div>
          <div>
            <label className="block text-xs text-[#58595B]/70 mb-2">Registration Source</label>
            <CustomSelect
              options={registrationSourceOptions}
              value={registrationSource}
              onChange={setRegistrationSource}
              placeholder="All Sources"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-[rgba(88,89,91,0.2)] mb-6 overflow-hidden">
        <div className="flex overflow-x-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <button
            onClick={() => setActiveTab('pre-clinic')}
            className={`px-6 py-3 text-sm whitespace-nowrap transition-colors border-b-2 ${
              activeTab === 'pre-clinic'
                ? 'border-[#2F9CC5] text-[#2F9CC5] bg-[#2F9CC5]/5'
                : 'border-transparent text-[#58595B]/70 hover:text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            Pre-Clinic
          </button>
          <button
            onClick={() => setActiveTab('rosters')}
            className={`px-6 py-3 text-sm whitespace-nowrap transition-colors border-b-2 ${
              activeTab === 'rosters'
                ? 'border-[#2F9CC5] text-[#2F9CC5] bg-[#2F9CC5]/5'
                : 'border-transparent text-[#58595B]/70 hover:text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            Rosters
          </button>
          <button
            onClick={() => setActiveTab('daily')}
            className={`px-6 py-3 text-sm whitespace-nowrap transition-colors border-b-2 ${
              activeTab === 'daily'
                ? 'border-[#2F9CC5] text-[#2F9CC5] bg-[#2F9CC5]/5'
                : 'border-transparent text-[#58595B]/70 hover:text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            Daily
          </button>
          <button
            onClick={() => setActiveTab('operations')}
            className={`px-6 py-3 text-sm whitespace-nowrap transition-colors border-b-2 ${
              activeTab === 'operations'
                ? 'border-[#2F9CC5] text-[#2F9CC5] bg-[#2F9CC5]/5'
                : 'border-transparent text-[#58595B]/70 hover:text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            Operations
          </button>
          <button
            onClick={() => setActiveTab('final')}
            className={`px-6 py-3 text-sm whitespace-nowrap transition-colors border-b-2 ${
              activeTab === 'final'
                ? 'border-[#2F9CC5] text-[#2F9CC5] bg-[#2F9CC5]/5'
                : 'border-transparent text-[#58595B]/70 hover:text-[#58595B] hover:bg-[#F5F5F5]'
            }`}
          >
            Final
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'pre-clinic' && renderPreClinicTab()}
      {activeTab === 'rosters' && renderRostersTab()}
      {activeTab === 'daily' && renderDailyTab()}
      {activeTab === 'operations' && renderOperationsTab()}
      {activeTab === 'final' && renderFinalTab()}
    </DashboardLayout>
  );
}
