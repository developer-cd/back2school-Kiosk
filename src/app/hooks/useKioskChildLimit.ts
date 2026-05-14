import { useMemo } from 'react';
import { useAppSelector } from '../store/hooks';

/** Mirrors web `useChildLimit`: `plannedChildCount` from user, count from `children.items`. */
export function useKioskChildLimit() {
  const user = useAppSelector(s => s.auth.user as any);
  const children = useAppSelector(s => s.children.items);

  return useMemo(() => {
    const plannedChildCount = Math.max(0, Number(user?.plannedChildCount ?? 0));
    const registeredCount = (children ?? []).length;
    const limitReached = plannedChildCount > 0 && registeredCount >= plannedChildCount;
    const canAddChild = !limitReached;
    const showRegistrationBanner =
      plannedChildCount > 0 ? registeredCount < plannedChildCount : registeredCount === 0;

    return {
      plannedChildCount,
      registeredCount,
      limitReached,
      canAddChild,
      showRegistrationBanner,
    };
  }, [user, children]);
}
