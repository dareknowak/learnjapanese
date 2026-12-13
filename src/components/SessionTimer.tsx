interface SessionTimerProps {
  formattedRemaining: string;
  progressPercent: number;
  isRunning: boolean;
  isFinished: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function SessionTimer({
  formattedRemaining,
  progressPercent,
  isRunning,
  isFinished,
  onStart,
  onPause,
  onReset,
}: SessionTimerProps) {
  return (
    <div className="session-timer">
      <div className="timer-value" aria-live="polite">
        {formattedRemaining}<small>{isRunning ? 'remaining' : 'session time'}</small>
      </div>
      <div className="session-progress" role="progressbar" aria-label="Session time elapsed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent}>
        <span style={{ width: `${progressPercent}%` }} />
      </div>
      <div className="timer-actions">
        {!isFinished && (isRunning
          ? <button className="timer-button" onClick={onPause}>Pause</button>
          : <button className="timer-button primary" onClick={onStart}>{progressPercent === 0 ? 'Start timer' : 'Resume'}</button>)}
        {progressPercent > 0 && <button className="timer-button" onClick={onReset}>Reset</button>}
      </div>
    </div>
  );
}
