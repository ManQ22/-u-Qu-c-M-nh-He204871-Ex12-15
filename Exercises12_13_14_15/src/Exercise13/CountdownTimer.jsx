import { useState, useEffect } from 'react';

export default function CountdownTimer() {
  const [timeRemaining, setTimeRemaining] = useState(10);

  useEffect(() => {
    if (timeRemaining <= 0) return;
    const timerId = setInterval(() => {
      setTimeRemaining(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeRemaining]);

  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>2. Countdown Timer</h5>
      <p style={{ margin: 0, fontSize: '14px' }}>
        Time Remaining: {timeRemaining}s {timeRemaining === 0 && <button onClick={() => setTimeRemaining(10)} style={{ fontSize: '11px', marginLeft: '5px' }}>Reset</button>}
      </p>
    </div>
  );
}