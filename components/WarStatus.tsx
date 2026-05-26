"use client";

import React, { useEffect, useState, useRef } from "react";
import { animate } from "framer-motion";

interface WarStatusProps {
  toingCount: number;
  zoingCount: number;
  zoingLabel?: string;
}

// Canvas 2D drift particles — red on left, green on right
function DriftCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = 80;
    type Dot = { x: number; y: number; vy: number; size: number; side: "red" | "green" };
    const dots: Dot[] = Array.from({ length: count * 2 }, (_, i) => {
      const side = i < count ? "red" : "green";
      return {
        x: side === "red"
          ? Math.random() * canvas.width * 0.45
          : canvas.width * 0.55 + Math.random() * canvas.width * 0.45,
        y: Math.random() * canvas.height,
        vy: -(0.3 + Math.random() * 0.5),
        size: Math.random() * 2 + 1,
        side,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fillStyle = d.side === "red"
          ? "rgba(255,48,8,0.55)"
          : "rgba(26,122,58,0.55)";
        ctx.fill();
        d.y += d.vy;
        if (d.y < -10) d.y = canvas.height + 10;
      }
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

// Smooth animated count display
function AnimatedNumber({ value, className }: { value: number; className: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  const fromValueRef = useRef(value);

  useEffect(() => {
    const controls = animate(fromValueRef.current, value, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate(latest) {
        const val = Math.round(latest);
        setDisplayValue(val);
        fromValueRef.current = val;
      },
    });
    return () => controls.stop();
  }, [value]);

  return <span className={className}>{displayValue.toLocaleString()}</span>;
}

export default function WarStatus({
  toingCount,
  zoingCount,
  zoingLabel = "DOWNLOADS",
}: WarStatusProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative bg-[#0D0D0D] rounded-[16px] mx-4 overflow-hidden min-h-[240px] select-none border border-[#222222]">
      {/* Canvas 2D drift particles — no Three.js dependency */}
      {mounted && (
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <DriftCanvas />
        </div>
      )}

      {/* HTML Overlay Content */}
      <div className="relative z-10 p-4 flex flex-col justify-between min-h-[240px]">
        {/* Header Section */}
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-[18px] text-white tracking-wide leading-none">
              WAR STATUS
            </span>
            <span className="font-body text-[13px] text-[#888888] mt-1.5">
              The battle has begun.
            </span>
          </div>

          {/* Pulsing Live Badge */}
          <div className="flex items-center gap-1.5 bg-[#1F1F1F] rounded-full px-2.5 py-1">
            <span className="font-body font-bold text-[10px] text-zred tracking-wider">
              LIVE
            </span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zred opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-zred"></span>
            </span>
          </div>
        </div>

        {/* Dashboard stats container */}
        <div className="relative flex items-stretch gap-3 mt-4">
          {/* TOING challenger card */}
          <div className="bg-[#2A0000] border border-[#500000] rounded-[12px] p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1">
                <span className="text-[12px]">⚡</span>
                <span className="font-display font-black text-[16px] text-white tracking-wide">
                  TOING
                </span>
              </div>
              <div className="font-body text-[11px] text-[#888888] mt-0.5">
                The Challenger
              </div>
            </div>

            <div className="mt-3">
              <div className="leading-none">
                <AnimatedNumber value={toingCount} className="font-display font-black text-[32px] text-zred" />
              </div>
              <div className="font-body text-[10px] text-[#888888] tracking-wider uppercase mt-1">
                DOWNLOADS
              </div>
            </div>

            {/* SVG line chart (upward red curve) */}
            <svg className="w-full h-6 mt-3 opacity-80" viewBox="0 0 100 20" fill="none">
              <path
                d="M0 18 Q 20 17, 40 12 T 80 5 T 100 2"
                stroke="#FF3008"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* VS Center badge */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-[#333333] border border-[#555555] rounded-full flex items-center justify-center text-white font-display font-extrabold text-[13px]">
            VS
          </div>

          {/* ZOING target card */}
          <div className="bg-[#00200A] border border-[#004010] rounded-[12px] p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-zgreen text-white font-display font-black text-[10px] flex items-center justify-center rounded-sm">
                  Z
                </div>
                <span className="font-display font-black text-[16px] text-white tracking-wide">
                  ZOING
                </span>
              </div>
              <div className="font-body text-[11px] text-[#888888] mt-0.5">
                Our Answer
              </div>
            </div>

            <div className="mt-3">
              <div className="leading-none">
                <AnimatedNumber value={zoingCount} className="font-display font-black text-[32px] text-zgreen" />
              </div>
              <div className="font-body text-[10px] text-[#888888] tracking-wider uppercase mt-1">
                {zoingLabel}
              </div>
            </div>

            {/* SVG line chart (green line growing) */}
            <svg className="w-full h-6 mt-3 opacity-80" viewBox="0 0 100 20" fill="none">
              <path
                d="M0 16 C 30 15, 50 14, 70 8 T 100 1"
                stroke="#1A7A3A"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
