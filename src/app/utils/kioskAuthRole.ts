/** Kiosk app: only parent accounts may use the flow (matches web `UserRole` gate). */
export function isKioskAllowedUserRole(user: unknown): boolean {
  return String((user as { role?: string })?.role ?? '').toLowerCase() === 'parent';
}
