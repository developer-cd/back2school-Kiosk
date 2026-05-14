Update ONLY the **Parent Create Account flow** in the existing "Project LINK – Back2School Clinic" design.

IMPORTANT:

* This is a FIX / UPDATE only for the **Create Account flow**
* Do NOT change any other Parent screens
* Do NOT redesign the whole parent module
* Do NOT change the content
* Do NOT change the order of the flow
* Keep the existing branding, colors, typography, spacing system, and component style already used in the project
* Improve only the UI polish, spacing, clarity, and UX accuracy
* Follow this flow EXACTLY as described below

---

## FLOW ORDER (LOCK THIS EXACTLY)

When user is on the Parent Login page and clicks **Create Account**, show this exact flow:

1. **Pre-Registration question screen**
2. **Parent / Guardian Registration form**
3. **Send Verification Code screen**
4. **Enter Verification Code screen**
5. **Success confirmation state**
6. Then land user into the parent platform

Do NOT skip any of these screens.
Do NOT merge these into fewer screens.
Do NOT invent extra steps.

---

## SCREEN 1: PRE-REGISTRATION

This is the FIRST screen after clicking **Create Account**.

Keep the top branding area and progress stepper.

Top content:

* Project LINK
* Back2School Clinic Scheduler

Stepper:

1. Pre-Registration
2. Parent Registration
3. Verification

Main heading:
**Does Your Child Need Back-to-School Clinic Services?**

Supporting text:
**Please review the statement below and select the option that best describes your child's current school enrollment and immunization status.**

Question card content:
**Is your child enrolling in a Hillsborough County Public or Charter School for the first time, OR does your child need vaccines and/or an updated Florida School Immunization Form (DH-680) for school enrollment?**

Buttons:

* Yes
* Not Sure
* No

Bottom link:

* Back to Login

FLOW RULE:

* If user clicks **Yes** OR **Not Sure**, move to the next screen
* Keep this behavior exactly
* Do NOT change the wording
* Do NOT replace buttons with radio buttons

UX improvements allowed:

* cleaner spacing
* better card padding
* better visual hierarchy
* clearer button states

---

## SCREEN 2: PARENT / GUARDIAN REGISTRATION

This is the SECOND screen.

Keep the same top branding and same stepper.
Active step:

* Parent Registration

Title:
**Parent / Guardian Registration**

Use the exact same content structure and section titles.

SECTION 2.1:
**2.1 Parent / Guardian Details**

Fields:

* First Name *
* Last Name *
* Email Address *
* Primary Phone *
* Phone Type *
* How many children are you registering for an appointment? *
* Password *
* Confirm Password *

Helper text:

* Must be at least 6 characters

SECTION 2.2:
**2.2 Address Information**

Fields:

* Street Address *
* Unit / Apartment Number
* City *
* State
* Zip Code *

SECTION 2.3:
**2.3 Language Preferences**

Fields:

* Preferred Language *
* Translation Language (Optional)

SECTION 2.4:
**2.4 Additional Parent / Guardian (Optional)**

Question:
**Would you like to add an additional Parent/Guardian contact?**

Buttons:

* Yes
* No

SECTION 2.5:
**2.5 Required Acknowledgments**

Keep the acknowledgment area and checkbox structure exactly as in the existing prototype/design.
Do NOT rewrite the acknowledgment content.
Do NOT remove any checkbox.

Bottom actions:

* Back
* Next: Verify Phone

FLOW RULE:

* User fills the form
* User checks required acknowledgments
* User clicks **Next: Verify Phone**
* Then move to the next screen

UX improvements allowed:

* better field alignment
* stronger section separation
* cleaner two-column layout
* improved checkbox readability
* fixed spacing and padding

Do NOT:

* rename sections
* reorder sections
* remove fields
* add new fields

---

## SCREEN 3: SEND VERIFICATION CODE

This is the THIRD screen after clicking **Next: Verify Phone**.

Keep the same stepper.
Active step:

* Verification

Main title:
**Verify Your Phone Number**

Supporting text:
**Verify your phone number using a one-time SMS code.**

Show card content:

* Sending code to
* the user phone number

Primary button:
**Send Verification Code**

Bottom link:

* Back to Registration

FLOW RULE:

* User clicks **Send Verification Code**
* Then move to the next screen

IMPORTANT:

* This screen must stay separate from the code entry screen
* Do NOT combine them into one screen

---

## SCREEN 4: ENTER VERIFICATION CODE

This is the FOURTH screen.

Keep the same stepper and same layout style.

Main title:
**Verify Your Phone Number**

Supporting text:
**Verify your phone number using a one-time SMS code.**

Inside the card:

* Sending code to
* the user phone number
* label: **Enter 6-digit verification code**
* one 6-digit code input area
* helper text below the input
* primary button: **Verify Code**

Keep content exactly as currently shown.

FLOW RULE:

* User enters code
* User clicks **Verify Code**
* Then move to success state

UX improvements allowed:

* cleaner code input styling
* better spacing
* better button state clarity

---

## SCREEN 5: SUCCESS CONFIRMATION

This is the FIFTH screen/state after successful code verification.

Show a clear success confirmation message/state.

Purpose:

* confirm account creation / verification success
* then continue user into the parent platform

Keep this state minimal, clean, and consistent with the current design system.

Do NOT add extra actions that break flow.

---

## FINAL LANDING

After success, user lands into the existing parent platform.

Do NOT redesign the parent platform in this prompt.
Only connect the flow correctly.

---

## STRICT UI / UX RULES

* Use the existing brand colors only
* Keep the same design language already established
* Keep the existing content exactly
* Improve only spacing, hierarchy, visual polish, and UX accuracy
* Do NOT invent new content
* Do NOT shorten the flow
* Do NOT create a generic signup flow
* Do NOT merge Send Verification Code and Enter Verification Code into one screen
* Do NOT remove the Pre-Registration screen

---

## OUTPUT REQUIREMENT

Update ONLY the Parent Create Account flow with these exact screens:

1. Pre-Registration
2. Parent / Guardian Registration
3. Send Verification Code
4. Enter Verification Code
5. Success Confirmation

Keep the content and flow exactly as described above.
Do not touch the rest of the parent module.
