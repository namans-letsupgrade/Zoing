"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

interface Props {
  trigger: boolean;
  colors?: string[];
}

export default function ConfettiBurst({
  trigger,
  colors = ["#FF3008", "#FFD700", "#FFFFFF", "#FF6B35"],
}: Props) {
  useEffect(() => {
    if (!trigger) return;
    const duration = 2000;
    const end = Date.now() + duration;
    
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
    }, 80);

    return () => clearInterval(interval);
  }, [trigger, colors]);

  return null;
}
