Update the existing Admin Panel UI for "Project LINK – Back2School Clinic".

IMPORTANT:

* This prompt is ONLY for the Reports module
* Follow the actual prototype flow and content structure
* Do NOT redesign the overall admin layout
* Keep the same sidebar, topbar, spacing system, and visual language already established
* This is a refinement based on the real Reports recording
* Do NOT replace report tabs with a generic reusable report table system
* Keep content structure aligned with the prototype
* Improve the UI design only, not the information architecture

---

## STRICT RULES

* Use ONLY brand colors:
  Orange (#F05A28), Green (#8CC63F), Light Blue (#2F9CC5), Deep Blue (#1F6FA9), Dark Gray (#58595B), White (#FFFFFF), Light Gray (#F5F5F5)
* Do NOT introduce new colors
* Keep the UI minimal, modern, clean, and professional
* Maintain consistent spacing, alignment, hierarchy, and reusable components
* Do NOT add extra tabs or extra report categories
* Do NOT remove any existing report tab
* Keep the Reports module as a tab-based analytics hub
* Use modern charts/cards/tables, but do not overdesign

---

## SCREEN: REPORTS

Use the existing admin layout:

* Sidebar unchanged
* Topbar unchanged
* Main content area for Reports only

---

## TOP FILTER AREA

At the top of the Reports content area, include:

1. Registration Source dropdown

   * Default state: "All Sources"

2. Clear All Filters action

   * Right aligned

Keep this top filter area clean and minimal.

Do NOT overload this area with extra filters unless already required later.

---

## REPORT TABS

Create a clean horizontal tab row with EXACTLY these tabs:

1. Registrations
2. Demographics
3. Service Types
4. Attendance
5. Financial
6. Insurance
7. Kiosk Activity
8. Strategic
9. Data Integrity

Design rules:

* Active tab clearly highlighted
* Keep tabs clean, slim, and easy to scan
* Preserve the same order exactly
* Do NOT rename tabs

---

## TAB 1: REGISTRATIONS

Create a clean report section titled:
"Registration Details"

Show a table with these columns:

* Conf #
* Patient
* Location
* Date & Time
* Service
* Source
* Status

Design rules:

* Keep table wide, readable, and clean
* Use status pills where appropriate
* Use source tags if needed
* Keep row spacing balanced

---

## TAB 2: DEMOGRAPHICS

Create a dashboard-style layout with 4 report blocks:

1. Race Distribution
2. School Type Distribution
3. ZIP Code Distribution
4. Grade Level Distribution

Recommended layout:

* Top row: 2 charts
* Bottom row: 2 charts

Chart guidance:

* Use simple pie/donut/bar charts
* Keep charts modern and minimal
* Avoid heavy decoration

---

## TAB 3: SERVICE TYPES

Create:

A. Top KPI card row with 3 cards:

* Not Sure Responses
* Full Service Required
* Partial Service Required

B. Below that, one chart section:

* Service Type Breakdown

Design rules:

* KPI cards should be compact and clean
* Breakdown chart should be visually clear and readable

---

## TAB 4: ATTENDANCE

Create one main report block:

* Attendance Status

Show a bar chart or similar clean visualization for:

* Confirmed
* Checked In
* No Show
* Cancelled

Keep it simple and readable.

---

## TAB 5: FINANCIAL

Keep a dedicated Financial tab in the tab row.

Design it as a clean placeholder-ready analytics section that matches the system style.

Include:

* A titled financial report area
* Space for future financial metrics/cards/charts/tables
* Keep it structured and intentionally minimal

IMPORTANT:

* Do NOT invent random financial content
* Keep it ready for future expansion
* Maintain visual consistency with other tabs

---

## TAB 6: INSURANCE

Create the following sections:

1. Insurance Eligibility Breakdown
2. Healthcare Provider Distribution
3. Insurance per Location
4. Insurance per Time Slot

Recommended layout:

* Top row: 2 visualizations
* Bottom row: 2 tables

Design rules:

* Keep charts and tables balanced
* Use a donut/pie chart and bar chart where suitable
* Keep tables compact and readable

---

## TAB 7: KIOSK ACTIVITY

Create:

A. KPI cards row:

* Total Kiosk Registrations
* Same-Day Bookings
* Language Distribution

B. Report sections:

* Kiosk Usage by Location
* Kiosk Bookings by Time Slot
* Same-Day Physical Time Slot Utilization

Design rules:

* Use a mix of cards + charts
* Keep layout spacious and easy to scan
* Do NOT overcomplicate visuals

---

## TAB 8: STRATEGIC

Create:

A. KPI card row:

* Reschedule Volume
* Duplicate Attempts Blocked
* Avg. Days to Clinic

B. Below that:

* Overall Time Slot Utilization

For utilization, use compact horizontal utilization cards or progress-style blocks for multiple time slots such as:

* 9AM
* 10AM
* 11AM
* 12PM

Keep them clean and modern.

---

## TAB 9: DATA INTEGRITY

Create:

A. KPI cards row:

* Incomplete Registrations
* Duplicate Attempts Blocked
* Same-Day Override Events

B. Lower content sections:

1. Qualifying Question Responses
2. Insurance Eligibility Summary
3. Active Override Events

Recommended layout:

* Left: Qualifying Question Responses table
* Right: Insurance Eligibility Summary cards
* Bottom or lower-right: Active Override Events list/table

Design rules:

* Maintain strong information hierarchy
* Keep summary cards visually grouped
* Keep tables and lists readable

---

## COMPONENT RULES

* Reuse existing admin components where possible:

  * cards
  * tabs
  * tables
  * chart containers
  * tags
  * buttons
  * filters
* Keep all report blocks modular
* Do NOT redesign the overall admin shell
* Keep layout stable so future content updates do not break the Reports screen

---

## VISUAL RULES

* Improve the UI quality significantly compared to the prototype
* Keep the prototype content and structure
* Do NOT blindly copy the prototype styling
* Use modern cards, cleaner spacing, and better visual grouping
* Charts should feel polished but not flashy
* Keep white space balanced

---

## OUTPUT REQUIREMENT

Generate the Reports module as one structured tabbed experience with these exact tabs:

* Registrations
* Demographics
* Service Types
* Attendance
* Financial
* Insurance
* Kiosk Activity
* Strategic
* Data Integrity

Make each tab follow its actual content structure from the prototype recording.
Do not convert all tabs into the same repeated layout.
Keep everything minimal, modern, clean, and production-ready.
