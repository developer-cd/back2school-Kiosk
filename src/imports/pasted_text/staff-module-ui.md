Update the existing UI system for "Project LINK – Back2School Clinic".

IMPORTANT:

* This prompt is ONLY for the Staff module
* Follow the actual prototype structure and content exactly
* Do NOT add extra modules or extra screens
* Do NOT add Notifications, Appointments, Same-Day Physical, or other unnecessary items
* Kiosk Mode may exist in the prototype sidebar, but it is NOT part of the current design scope
* Improve the UI design only
* Keep the content and behavior exactly aligned with the prototype
* Maintain the same branding, components, spacing, and design system already established in the Admin module

---

## STRICT RULES

* Use ONLY the existing brand colors already established from the logo
* Use the SAME overall design system, spacing, typography, buttons, cards, inputs, table style, modal style, and toast style as the Admin module
* Keep the structure modular and stable
* Do NOT invent extra features
* Do NOT change the information architecture
* Do NOT change screen content labels
* Keep all content as-is and improve only the UI quality and UX clarity

---

## STAFF MODULE SCOPE

Create ONLY these screens / states:

1. Staff Login
2. Clinic Check-In
3. Edit Child Armband Modal
4. Edit Parent Armband Modal
5. Day-Of Operations Report

Nothing else.

---

## SCREEN 1: STAFF LOGIN

Use the same authentication style already used in the system.

Content:

* Title: "Staff Login"
* Subtitle: "Access clinic operations"

Fields:

* Email or Phone
* Password

Actions:

* Primary button: "Login"
* Secondary action: "Back to Role Selection"

Keep this simple and consistent with Admin Login.
Do NOT add signup.

---

## SCREEN 2: CLINIC CHECK-IN

Use the standard app shell layout:

* Left sidebar
* Main content area

Keep the Staff sidebar minimal.

Sidebar should include:

* Check-In
* Day Reports

Do NOT add extra top-level items beyond what is required for current scope.

Main content:

Title:

* "Clinic Check-In"

Subtitle:

* "Search by patient name or appointment ID."

Search area:

* One search input at the top

Below search:

* One table-based clinic check-in view

Keep the table content exactly aligned with the prototype.

Table columns:

* Patient
* Conf #
* Time
* Service
* Child Armband
* Parent Armband
* Status
* Action

Table behavior:

* Child Armband cell includes edit action
* Parent Armband cell includes edit action
* Status remains visible in-row
* Action remains visible in-row
* Keep this as an operational table, not a generic data table

Do NOT replace this with cards or a multi-step flow.

---

## SCREEN 3: EDIT CHILD ARMBAND MODAL

When user clicks the Child Armband edit control, open a modal.

Modal title:

* "Edit Child Armband"

Field:

* Dropdown labeled:
  "Select Child Armband Color"

Default value can reflect the existing record state.

Actions:

* "Cancel"
* "Save Changes"

Important:

* Keep this modal simple and centered
* Do NOT change this flow into a full page
* Keep the dropdown interaction clear and clean

---

## SCREEN 4: EDIT PARENT ARMBAND MODAL

When user clicks the Parent Armband edit control, open a modal.

Modal title:

* "Edit Parent Armband"

Field:

* Dropdown labeled:
  "Select Parent Armband Color"

Actions:

* "Cancel"
* "Save Changes"

Keep same modal style as the child armband modal.

---

## SUCCESS FEEDBACK

After saving armband changes, show a clean success toast.

Examples:

* "Child armband updated successfully."
* "Parent armband updated successfully."

Keep toast minimal and aligned with the existing system style.

---

## SCREEN 5: DAY-OF OPERATIONS REPORT

This is a separate screen from Check-In.

Title:

* "Day-Of Operations Report"

Subtitle:

* "Real-time view of today's clinic attendance."

Top KPI cards:

* Total Expected
* Checked In
* No Shows
* Remaining

Below KPI cards:
Section title:

* "Today's Roster"

Roster table columns:

* Time
* Patient
* Service Required
* Status

Keep this screen clean and readable.
Do NOT add extra filters, tabs, or charts unless they already exist in the prototype.
Do NOT make it look like the Admin Reports module.

---

## UX RULES

* Staff module must feel focused and operational
* Keep it lightweight
* Keep actions immediate
* Keep screen content exactly aligned with the prototype
* Improve spacing, clarity, hierarchy, and visual polish only
* Do NOT change content structure

---

## COMPONENT RULES

* Reuse the same existing system components:
  sidebar
  inputs
  tables
  status pills
  modals
  buttons
  KPI cards
  toasts

* Keep layout and structure stable for future updates

* Do NOT create a new design language for Staff

---

## OUTPUT REQUIREMENT

Generate ONLY:

1. Staff Login
2. Clinic Check-In
3. Edit Child Armband Modal
4. Edit Parent Armband Modal
5. Day-Of Operations Report

Do not generate any additional staff screens.
Keep everything minimal, modern, clean, and production-ready.
