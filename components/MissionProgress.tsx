"use client";

import React from "react";
import { motion } from "framer-motion";

interface MissionProgressProps {
  label?: string;
  current: number;
  total: number;
}

export default function MissionProgress({
  label = "MISSION START",
  current,
  total,
}: MissionProgressProps) {
  // Ensure we don't divide by zero or exceed bounds
  const percentage = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;

  return (
    <div className="w-full bg-white border-b border-[#EEEEEE] px-4 py-2 flex items-center gap-2 select-none">
      {/* LEFT: Label and Circle */}
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="font-body font-bold text-[10px] text-zred tracking-[0.1em] uppercase">
          {label}
        </span>
        <div className="w-1.5 h-1.5 bg-zred rounded-full"></div>
      </div>

      {/* CENTER: Progress bar */}
      <div className="flex-1 mx-2 bg-zborder h-1 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="bg-zred h-full rounded-full"
        />
      </div>

      {/* RIGHT: Fraction */}
      <span className="font-body text-[12px] text-zmuted shrink-0">
        {current}/{total}
      </span>
    </div>
  );
}
