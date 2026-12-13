import { useState, useEffect, useRef, useCallback } from 'react';

interface SessionState {
  secondsRemaining: number;
  secondsElapsed: number;
  isRunning: boolean;
  isFinished: boolean;
}

export function useSession(durationSeconds: number) {
  const [state, setState] = useState<SessionState>({
    secondsRemaining: durationSeconds,
    secondsElapsed: 0,
    isRunning: false,
    isFinished: false,
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    setState(prev => {
      if (prev.secondsRemaining <= 1) {
        return { ...prev, secondsRemaining: 0, isRunning: false, isFinished: true, secondsElapsed: prev.secondsElapsed + 1 };
      }
      return {
        ...prev,
        secondsRemaining: prev.secondsRemaining - 1,
        secondsElapsed: prev.secondsElapsed + 1,
      };
    });
  }, []);

  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = setInterval(tick, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state.isRunning, tick]);

  const start = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: true, isFinished: false }));
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  const reset = useCallback(() => {
    setState({
      secondsRemaining: durationSeconds,
      secondsElapsed: 0,
      isRunning: false,
      isFinished: false,
    });
  }, [durationSeconds]);

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return {
    ...state,
    start,
    pause,
    reset,
    formattedRemaining: formatTime(state.secondsRemaining),
    progressPercent: Math.round((state.secondsElapsed / durationSeconds) * 100),
  };
}
