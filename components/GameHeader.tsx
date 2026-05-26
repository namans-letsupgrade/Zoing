"use client";

import React, { useEffect, useRef, useState } from "react";
import { Trophy } from "lucide-react";
import { useGame } from "@/lib/store";
import { animate } from "framer-motion";
import clsx from "clsx";

interface GameHeaderProps {
  showRP?: boolean;
}

export default function GameHeader({ showRP = true }: GameHeaderProps) {
  const currentRP = useGame((state) => state.currentRP);
  const [displayedRP, setDisplayedRP] = useState(currentRP);
  const [flash, setFlash] = useState<"green" | "red" | null>(null);
  const prevRPRef = useRef(currentRP);

  useEffect(() => {
    const prev = prevRPRef.current;
    if (prev !== currentRP) {
      // Trigger counter animation
      const controls = animate(prev, currentRP, {
        duration: 0.6,
        ease: "easeOut",
        onUpdate(value) {
          setDisplayedRP(Math.round(value));
        },
      });

      // Trigger flash highlight
      setFlash(currentRP > prev ? "green" : "red");
      const timer = setTimeout(() => {
        setFlash(null);
      }, 1000);

      prevRPRef.current = currentRP;
      return () => {
        controls.stop();
        clearTimeout(timer);
      };
    }
  }, [currentRP]);

  return (
    <header className="sticky top-0 z-50 w-full h-[64px] bg-white border-b border-[#EEEEEE] px-4 flex items-center justify-between select-none">
      {/* LEFT: Hamburger menu */}
      <button className="flex flex-col justify-between w-5 h-3.5 focus:outline-none" aria-label="Menu">
        <span className="w-full h-[2px] bg-[#1A1A1A] rounded"></span>
        <span className="w-full h-[2px] bg-[#1A1A1A] rounded"></span>
        <span className="w-full h-[2px] bg-[#1A1A1A] rounded"></span>
      </button>

      {/* CENTER: Logo */}
      <div className="flex flex-col items-center justify-center">
        <span className="font-display font-black text-[24px] text-zred tracking-tight leading-none">
          ZOING
        </span>
        <span className="font-body font-medium text-[12px] text-zgray mt-[-2px] leading-none">
          by zomato
        </span>
      </div>

      {/* RIGHT: RP Badge */}
      <div className="min-w-[60px] flex justify-end">
        {showRP && (
          <div
            className={clsx(
              "flex items-center gap-1 px-2.5 py-1.5 rounded-full transition-all duration-300",
              flash === "green" && "bg-zgreen-bg scale-110",
              flash === "red" && "bg-zred-light scale-110",
              !flash && "bg-transparent"
            )}
          >
            <Trophy className="w-[18px] h-[18px] text-zred fill-zred" />
            <span className="font-body font-bold text-[15px] text-zred leading-none">
              {displayedRP}
            </span>
            <span className="font-body font-medium text-[13px] text-zgray leading-none">
              RP
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
