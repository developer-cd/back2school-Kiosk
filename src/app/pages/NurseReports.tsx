import React, { useState } from 'react';
import { NurseDashboardLayout } from '../components/NurseDashboardLayout';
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

export default function NurseReports() {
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
    <NurseDashboardLayout title="Reports">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[#58595B] mb-1">Nurse Reports</h1>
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

        {/* REPORT 3: Appointment Roster */}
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

        {/* REPORT 4: Records Maintenance Report */}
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

        {/* REPORT 5: Service Work Queue */}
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
      </div>
    </NurseDashboardLayout>
  );
}
