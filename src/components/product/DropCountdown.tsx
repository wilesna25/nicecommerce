"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";

interface DropCountdownProps {
  targetDate: any; // Firebase Timestamp or Date
  onComplete?: () => void;
}

export function DropCountdown({ targetDate, onComplete }: DropCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const target = targetDate?.seconds ? new Date(targetDate.seconds * 1000) : new Date(targetDate);
      const difference = +target - +new Date();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft(null);
        onComplete?.();
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();

    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  if (!timeLeft) return null;

  return (
    <div className="flex gap-2">
      {[
        { label: "D", value: timeLeft.days },
        { label: "H", value: timeLeft.hours },
        { label: "M", value: timeLeft.minutes },
        { label: "S", value: timeLeft.seconds },
      ].map((item, i) => (
        <div key={item.label} className="flex flex-col items-center">
          <div className="bg-black/80 backdrop-blur-md text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg border border-white/10">
            <span className="text-xs font-black italic tracking-tighter">
              {String(item.value).padStart(2, '0')}
            </span>
          </div>
          <span className="text-[8px] font-black text-white/50 mt-1 uppercase tracking-widest">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

