'use client';

import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface EmotionalMemorialTimerProps {
  title: string;
  subtitle: string;
  targetDate: string;
  side: 'left' | 'right';
}

export default function EmotionalMemorialTimer({ title, subtitle, targetDate, side }: EmotionalMemorialTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = now - target;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!mounted) return null;

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className={`flex-1 ${side === 'left' ? 'pr-8 md:pr-12 border-r border-yellow-600/20' : 'pl-8 md:pl-12'}`}>
      <div className="text-center">
        <h3 className="text-2xl md:text-4xl font-serif text-white mb-3 tracking-wide cinematic-text">
          {title}
        </h3>
        
        <p className="text-sm md:text-lg text-gray-400 mb-12 font-light italic leading-relaxed">
          {subtitle}
        </p>

        <div className="grid grid-cols-4 gap-3 md:gap-6">
          {[
            { value: timeLeft.days, label: 'Days' },
            { value: timeLeft.hours, label: 'Hours' },
            { value: timeLeft.minutes, label: 'Minutes' },
            { value: timeLeft.seconds, label: 'Seconds' }
          ].map((item, index) => (
            <div key={item.label} className="flex flex-col items-center">
              <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 p-3 md:p-6 rounded-xl border border-gray-700/50 shadow-2xl backdrop-blur-sm">
                <span className={`text-2xl md:text-5xl font-bold text-white memorial-glow ${
                  item.label === 'Seconds' ? 'memorial-pulse' : ''
                }`}>
                  {formatNumber(item.value)}
                </span>
              </div>
              <span className="text-xs md:text-sm text-yellow-600/80 mt-3 font-medium tracking-widest uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}