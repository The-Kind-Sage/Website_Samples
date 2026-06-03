import { useEffect, useRef } from 'react';

/** Debounced save — no visible status (avoids layout flicker in admin) */
export function useAutoSave<T>(
  data: T | null,
  saveFn: (data: T) => Promise<unknown>,
  options: { delay?: number; enabled?: boolean } = {}
) {
  const { delay = 900, enabled = true } = options;
  const skipNext = useRef(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!enabled || !data) return;

    if (skipNext.current) {
      skipNext.current = false;
      return;
    }

    if (timer.current) clearTimeout(timer.current);

    timer.current = setTimeout(async () => {
      try {
        await saveFn(data);
        skipNext.current = true;
      } catch {
        /* silent — user can refresh if save failed */
      }
    }, delay);

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [data, enabled, delay, saveFn]);

  const resetSkip = () => {
    skipNext.current = true;
  };

  return { resetSkip };
}
