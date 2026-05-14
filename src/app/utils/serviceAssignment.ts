/** Parity with back2school-frontend `src/utils/serviceAssignment.ts` */

export type ServiceType =
  | 'routine_immunizations_only'
  | 'immunization_records_transfer_only'
  | 'school_physical_only'
  | 'routine_immunization_and_physical'
  | 'physical_and_records_transfer'
  | 'no_service_required';

interface QualifyingAnswers {
  newToHCSchool: 'yes' | 'no';
  vaccinesUpToDate: 'yes' | 'no' | 'not_sure';
  dh680Updated: 'yes' | 'no' | 'not_sure';
}

export function assignServiceType(answers: QualifyingAnswers): ServiceType {
  const { newToHCSchool, vaccinesUpToDate, dh680Updated } = answers;

  if (newToHCSchool === 'yes') {
    if (
      vaccinesUpToDate === 'no' ||
      vaccinesUpToDate === 'not_sure' ||
      dh680Updated === 'not_sure'
    ) {
      return 'routine_immunization_and_physical';
    }
    if (vaccinesUpToDate === 'yes' && dh680Updated === 'no') {
      return 'physical_and_records_transfer';
    }
    if (vaccinesUpToDate === 'yes' && dh680Updated === 'yes') {
      return 'school_physical_only';
    }
  } else {
    if (vaccinesUpToDate === 'yes' && dh680Updated === 'no') {
      return 'no_service_required';
    }
    if (vaccinesUpToDate === 'no') {
      return 'routine_immunizations_only';
    }
    if (vaccinesUpToDate === 'yes' && dh680Updated === 'yes') {
      return 'immunization_records_transfer_only';
    }
    if (vaccinesUpToDate === 'not_sure' || dh680Updated === 'not_sure') {
      return 'immunization_records_transfer_only';
    }
  }

  return 'routine_immunization_and_physical';
}
