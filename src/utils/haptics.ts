'use client';

/**
 * Trigger subtle haptic vibration on mobile devices supporting the Vibration API.
 */
export const triggerHaptic = (pattern: number | number[] = 12) => {
  if (typeof window !== 'undefined' && 'navigator' in window && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore if blocked by browser policy
    }
  }
};
