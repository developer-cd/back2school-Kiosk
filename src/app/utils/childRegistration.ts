import { assignServiceType } from './serviceAssignment';
import { normalizeAssignedServiceTypeFromAssignApi } from './assignServiceTypeNormalize';

export const CHILD_AGE_VALIDATION_MESSAGE =
  'Child must be 5 years old on or before September 30 to be eligible.';

/** Parity with back2school-frontend `src/utils/helpers.ts` `isDobEligibleBySept30`. */
export function isDobEligibleBySept30(
  dobIso: string,
  year: number = new Date().getFullYear(),
): boolean {
  if (!dobIso) return false;
  const dob = new Date(dobIso);
  if (Number.isNaN(dob.getTime())) return false;
  const fifthBirthday = new Date(dob);
  fifthBirthday.setFullYear(dob.getFullYear() + 5);
  const cutoff = new Date(`${year}-09-30T23:59:59.999`);
  return fifthBirthday.getTime() <= cutoff.getTime();
}

function calculateAge(dobIso: string): number {
  const birthDate = new Date(dobIso);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

/** Oldest date of birth still allowed (child age ≤ 18). */
export function getKioskChildDobMinIso(): string {
  const t = new Date();
  t.setHours(12, 0, 0, 0);
  t.setFullYear(t.getFullYear() - 19);
  t.setDate(t.getDate() + 1);
  return formatLocalYmd(t);
}

/** Latest date of birth still allowed (child age ≥ 5). */
export function getKioskChildDobMaxIso(): string {
  const t = new Date();
  t.setHours(12, 0, 0, 0);
  t.setFullYear(t.getFullYear() - 5);
  return formatLocalYmd(t);
}

function formatLocalYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export type KioskChildDobAgeReason = 'invalid' | 'too_young' | 'too_old';

export function validateKioskChildDobAgeRange(
  dobIso: string,
): { ok: true } | { ok: false; reason: KioskChildDobAgeReason } {
  const raw = String(dobIso ?? '').trim();
  if (!raw) return { ok: false, reason: 'invalid' };
  const birthDate = new Date(raw);
  if (Number.isNaN(birthDate.getTime())) return { ok: false, reason: 'invalid' };
  const age = calculateAge(raw);
  if (age < 5) return { ok: false, reason: 'too_young' };
  if (age > 18) return { ok: false, reason: 'too_old' };
  return { ok: true };
}

export function validateChildAge(
  dobIso: string,
): { ok: true } | { ok: false; message: string } {
  if (!dobIso || !isDobEligibleBySept30(dobIso)) {
    return { ok: false, message: CHILD_AGE_VALIDATION_MESSAGE };
  }
  return { ok: true };
}

type YesNo = 'yes' | 'no';
type YesNoNotSure = 'yes' | 'no' | 'not_sure';

function normalizeNotSure(v: string): 'not_sure' | null {
  if (v === 'not_sure' || v === 'not-sure') return 'not_sure';
  return null;
}

export type QualifyingAnswersNormalized = {
  newToHCSchool: YesNo;
  vaccinesUpToDate: YesNoNotSure;
  dh680Updated: YesNoNotSure;
};

export function processQualifyingAnswers(input: {
  newToHCSchool: string;
  vaccinesUpToDate: string;
  dh680Updated: string;
}): QualifyingAnswersNormalized {
  const newToHCSchool: YesNo = input.newToHCSchool === 'yes' ? 'yes' : 'no';

  const vaccinesUpToDate: YesNoNotSure =
    input.vaccinesUpToDate === 'yes'
      ? 'yes'
      : input.vaccinesUpToDate === 'no'
        ? 'no'
        : normalizeNotSure(input.vaccinesUpToDate) ?? 'not_sure';

  const dh680Updated: YesNoNotSure =
    input.dh680Updated === 'yes'
      ? 'yes'
      : input.dh680Updated === 'no'
        ? 'no'
        : normalizeNotSure(input.dh680Updated) ?? 'not_sure';

  return { newToHCSchool, vaccinesUpToDate, dh680Updated };
}

/** Parity with back2school-frontend `src/utils/childRegistration.ts` `buildChildRegistrationPayload`. */
export function buildChildRegistrationPayload(input: {
  parentId: string;
  relationshipToChild: string;
  relationshipOther?: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  race: string;
  ethnicity: string;
  schoolType: string;
  schoolName?: string;
  gradeLevel: string;
  zipCode: string;
  hasAllergies: 'yes' | 'no';
  allergyDetails?: string;
  insuranceType: string;
  healthcareProvider: string;
  insuranceAcknowledged: boolean;
  qualifying: {
    newToHCSchool: string;
    vaccinesUpToDate: string;
    dh680Updated: string;
  };
  /** Kiosk: assign-service response from Step 2 — used instead of client `assignServiceType` when set. */
  assignedServiceTypeOverride?: string | null;
  immunizationRecordUploaded?: boolean;
  immunizationRecordPath?: string;
  fileUploadUrl?: string;
}) {
  const age = calculateAge(input.dateOfBirth);
  const insuranceEligible = input.insuranceType !== 'private_blocked';
  const qualifyingAnswers = processQualifyingAnswers(input.qualifying);
  const assignedServiceType =
    input.assignedServiceTypeOverride != null &&
    String(input.assignedServiceTypeOverride).trim().length > 0
      ? normalizeAssignedServiceTypeFromAssignApi(String(input.assignedServiceTypeOverride).trim())
      : assignServiceType(qualifyingAnswers);

  return {
    parentId: input.parentId,
    relationshipToChild: input.relationshipToChild,
    relationshipOther: input.relationshipOther,
    firstName: input.firstName,
    lastName: input.lastName,
    dateOfBirth: input.dateOfBirth,
    age,
    gender: input.gender,
    race: input.race,
    ethnicity: input.ethnicity,
    school: input.schoolName || 'Not Specified',
    schoolName: input.schoolName,
    schoolType: input.schoolType,
    gradeLevel: input.gradeLevel,
    zipCode: input.zipCode,
    allergies: input.hasAllergies === 'yes' ? input.allergyDetails || '' : 'None',
    allergyDetails: input.allergyDetails,
    immunizationRecordUploaded:
      Boolean(input.immunizationRecordUploaded) || Boolean(input.immunizationRecordPath),
    immunizationRecordPath: input.immunizationRecordPath,
    fileUploadUrl: input.fileUploadUrl,
    insuranceType: input.insuranceType,
    healthcareProvider: input.healthcareProvider,
    insuranceEligible,
    insuranceAcknowledged: input.insuranceAcknowledged,
    qualifyingAnswers,
    assignedServiceType,
    registrationComplete: true,
  };
}
