"use client";

import React, { useEffect, useState } from "react";
import { Shield } from "lucide-react";
import { animate } from "framer-motion";

interface RPUpdateCardProps {
  from: number;
  to: number;
  label?: string;
}

export default function RPUpdateCard({
  from,
  to,
  label = "RP UPDATED",
}: RPUpdateCardProps) {
  const [displayedTo, setDisplayedTo] = useState(from);

  useEffect(() => {
    const controls = animate(from, to, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate(value) {
        setDisplayedTo(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [from, to]);

  return (
    <div className="bg-white border border-[#EEEEEE] rounded-[14px] p-4 mx-4 flex items-center gap-3 select-none">
      {/* LEFT: Green shield-star icon */}
      <div className="w-8 h-8 text-zgreen bg-[#E8F8EE] rounded-full p-1.5 flex items-center justify-center shrink-0">
        {/* We can use Shield with absolute positioning for a star, or custom star path */}
        <div className="relative w-full h-full flex items-center justify-center">
          <Shield className="w-5 h-5 fill-zgreen/10" />
          <span className="absolute text-[8px] font-bold text-zgreen mt-[-1px]">&#9733;</span>
        </div>
      </div>

      {/* CENTER: Text content */}
      <div className="flex flex-col">
        <span className="font-body font-bold text-[11px] text-zgreen tracking-wider uppercase">
          {label}
        </span>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-display font-bold text-[20px] text-zdark leading-none">
            {from} RP
          </span>
          <span className="text-zdark text-[16px] leading-none">&rarr;</span>
          <span className="font-display font-black text-[24px] text-zgreen leading-none">
            {displayedTo} RP
          </span>
        </div>
      </div>
    </div>
  );
}
