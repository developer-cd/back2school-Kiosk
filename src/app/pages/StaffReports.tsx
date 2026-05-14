import React, { useState } from 'react';
import { StaffDashboardLayout } from '../components/StaffDashboardLayout';
import { CustomSelect } from '../components/CustomSelect';
import { Download, Calendar } from 'lucide-react';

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

export default function StaffReports() {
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

  return (
    <StaffDashboardLayout title="Reports">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[#58595B] mb-1">Staff Reports</h1>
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

      {/* Reports */}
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
                  <td className="py-3 pr-4 text-[#58595B]">BTS-23456</td>
                  <td className="py-3 pr-4 text-[#58595B]">John Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">Emily Doe</td>
                  <td className="py-3 pr-4 text-[#58595B]">2015-08-15</td>
                  <td className="py-3 pr-4 text-[#58595B]">North Tampa</td>
                  <td className="py-3 pr-4 text-[#58595B]">2026-07-11</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">School Physical Only</td>
                  <td className="py-3 text-[#58595B]">Checked In</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 3: Time Slot Arrival Report */}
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
                  <td className="py-3 pr-4 text-[#58595B]">25</td>
                  <td className="py-3 pr-4 text-[#58595B]">18</td>
                  <td className="py-3 pr-4 text-[#58595B]">7</td>
                  <td className="py-3 pr-4 text-[#58595B]">15</td>
                  <td className="py-3 text-[#58595B]">3</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 4: Service Work Queue */}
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
                  <td className="py-3 pr-4 text-[#58595B]">5</td>
                  <td className="py-3 pr-4 text-[#58595B]">2015-08-15</td>
                  <td className="py-3 pr-4 text-[#58595B]">9:00 AM</td>
                  <td className="py-3 pr-4 text-[#58595B]">School Physical Only</td>
                  <td className="py-3 text-[#58595B]">Checked In</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* REPORT 5: Translation / Language Assistance Report */}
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
                  <td className="py-3 pr-4 text-[#58595B]">Back2School 2026</td>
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
    </StaffDashboardLayout>
  );
}
