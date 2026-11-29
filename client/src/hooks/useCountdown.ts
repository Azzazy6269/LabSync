import { useCallback, useEffect, useState } from 'react';

export function useCountdown(initialSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const restart = useCallback(
    (seconds: number = initialSeconds) => setSecondsLeft(seconds),
    [initialSeconds]
  );

  return { secondsLeft, isRunning: secondsLeft > 0, restart };
}
