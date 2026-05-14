/**
 * Backend assign-service returns human-readable labels (SERVICE_TYPES).
 * Child create / scheduling expect snake_case `ServiceType` (same as web).
 * Normalize here only — no backend changes required.
 */
const DISPLAY_TO_CODE: Record<string, string> = {
  'Routine Immunizations & School Physical': 'routine_immunization_and_physical',
  'School Physical & Immunization Records Transfer/Update': 'physical_and_records_transfer',
  'School Physical Only': 'school_physical_only',
  'Routine Immunizations Only': 'routine_immunizations_only',
  'Immunization Records Transfer/Update Only': 'immunization_records_transfer_only',
  'No Service Required for School Enrollment': 'no_service_required',
};

const KNOWN_CODES = new Set(Object.values(DISPLAY_TO_CODE));

export function normalizeAssignedServiceTypeFromAssignApi(raw: unknown): string {
  const s = String(raw ?? '').trim();
  if (!s) return '';
  if (KNOWN_CODES.has(s)) return s;
  const mapped = DISPLAY_TO_CODE[s];
  if (mapped) return mapped;
  return s;
}
