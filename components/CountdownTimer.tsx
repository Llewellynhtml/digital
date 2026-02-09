import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

const CountdownTimer: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [time, setTime] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        if (prev.seconds === 0) {
          if (prev.minutes === 0) return { minutes: 14, seconds: 59 }; // Reset for demo purposes
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { ...prev, seconds: prev.seconds - 1 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`flex items-center gap-2 font-mono font-bold text-brand-red ${className}`}>
      <Timer className="animate-pulse w-5 h-5" />
      <span>
        {String(time.minutes).padStart(2, '0')}:{String(time.seconds).padStart(2, '0')}
      </span>
    </div>
  );
};

export default CountdownTimer;