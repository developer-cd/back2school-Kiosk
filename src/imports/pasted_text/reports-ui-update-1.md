Update the existing Admin Panel UI for "Project LINK – Back2School Clinic".

IMPORTANT:

* This prompt is ONLY for the Reports module
* Follow the actual prototype structure and filter behavior
* Do NOT redesign the overall admin layout
* Keep the same sidebar, topbar, spacing system, and visual language already established
* Improve the UI design only, not the information architecture
* The top filter section must be global and apply to all report tabs

---

## STRICT RULES

* Use ONLY brand colors:
  Orange (#F05A28), Green (#8CC63F), Light Blue (#2F9CC5), Deep Blue (#1F6FA9), Dark Gray (#58595B), White (#FFFFFF), Light Gray (#F5F5F5)
* Do NOT introduce new colors
* Keep the UI minimal, modern, clean, and professional
* Maintain consistent spacing, alignment, hierarchy, and reusable components
* Do NOT add extra tabs or remove existing tabs
* Keep the Reports module as a tab-based analytics hub
* Use modern charts/cards/tables, but do not overdesign

---

## SCREEN: REPORTS

Use the existing admin layout:

* Sidebar unchanged
* Topbar unchanged
* Main content area for Reports only

---

## GLOBAL FILTER SECTION (VERY IMPORTANT)

At the top of the Reports content area, create one shared filter panel that applies to ALL report tabs.

Panel title:

* "Filters"

Include EXACTLY these fields and actions:

1. Location Filter Mode

   * Dropdown
   * Default value: "All Locations"

2. Date Filter Mode

   * Dropdown
   * Default value: "All Dates"

3. Registration Source

   * Dropdown
   * Default value: "All Sources"

4. Clear All Filters

   * Text action or button
   * Right aligned inside the filter panel

Layout rules:

* Place Location Filter Mode and Date Filter Mode on the top row
* Place Registration Source on the next row
* Place Clear All Filters aligned to the right side of the filter area
* The full filter panel should feel like one unified card/container
* These filters must remain visible above the tabs
* These filters apply globally to all report tabs

Do NOT move these filters inside individual tabs.

---

## REPORT TABS

Create a clean horizontal tab row below the global filter panel with EXACTLY these tabs:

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

---

## TAB 2: DEMOGRAPHICS

Create 4 report blocks:

1. Race Distribution
2. School Type Distribution
3. ZIP Code Distribution
4. Grade Level Distribution

Recommended layout:

* 2 charts on top row
* 2 charts on bottom row

---

## TAB 3: SERVICE TYPES

Create:

A. KPI cards row with:

* Not Sure Responses
* Full Service Required
* Partial Service Required

B. One chart section:

* Service Type Breakdown

---

## TAB 4: ATTENDANCE

Create one main report block:

* Attendance Status

Show clean status visualization for:

* Confirmed
* Checked In
* No Show
* Cancelled

---

## TAB 5: FINANCIAL

Keep a Financial tab with a structured, placeholder-ready report area.

Include:

* clean financial analytics section
* future-ready cards/charts/tables area

Do NOT invent random content.

---

## TAB 6: INSURANCE

Create:

1. Insurance Eligibility Breakdown
2. Healthcare Provider Distribution
3. Insurance per Location
4. Insurance per Time Slot

Recommended layout:

* 2 visualizations on top
* 2 tables below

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

---

## TAB 8: STRATEGIC

Create:

A. KPI cards row:

* Reschedule Volume
* Duplicate Attempts Blocked
* Avg. Days to Clinic

B. Overall Time Slot Utilization section

Use compact utilization cards or progress blocks.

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

---

## COMPONENT RULES

* Reuse existing admin components:

  * filter fields
  * cards
  * tabs
  * tables
  * chart containers
  * tags
  * buttons
* Keep all report blocks modular
* Keep layout stable so future updates do not break the Reports screen
* Do NOT redesign the admin shell

---

## VISUAL RULES

* Keep the prototype content and structure
* Improve UI quality significantly
* Use modern spacing and grouping
* Keep charts clean and readable
* Avoid visual clutter
* Maintain strong hierarchy between:
  Global Filters → Tabs → Tab Content

---

## OUTPUT REQUIREMENT

Generate the Reports module with:

1. One global filter panel at the top containing:

   * Location Filter Mode
   * Date Filter Mode
   * Registration Source
   * Clear All Filters

2. The exact tab row below it:

   * Registrations
   * Demographics
   * Service Types
   * Attendance
   * Financial
   * Insurance
   * Kiosk Activity
   * Strategic
   * Data Integrity

3. Proper tab-specific content below the tabs

Keep everything minimal, modern, clean, and production-ready.
