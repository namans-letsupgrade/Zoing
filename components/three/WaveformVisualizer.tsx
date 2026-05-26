"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Props {
  isLive: boolean;
  height?: number;
}

export default function WaveformVisualizer({
  isLive,
  height = 48,
}: Props) {
  const barsRef = useRef<HTMLDivElement>(null);
  const BAR_COUNT = 40;

  useEffect(() => {
    if (!barsRef.current || !isLive) return;
    const bars = barsRef.current.children;
    const animations: gsap.core.Tween[] = [];

    Array.from(bars).forEach((bar, i) => {
      const tween = gsap.to(bar, {
        scaleY: Math.random() * 0.8 + 0.2,
        duration: 0.15 + Math.random() * 0.2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: i * 0.02,
      });
      animations.push(tween);
    });

    return () => animations.forEach((a) => a.kill());
  }, [isLive]);

  return (
    <div
      ref={barsRef}
      className="flex items-center justify-center gap-[2px] select-none"
      style={{ height }}
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        <div
          key={i}
          className="rounded-full origin-center"
          style={{
            width: 3,
            height: height * 0.6,
            background: `linear-gradient(to top, #FF3008, #FF6B35)`,
            transform: "scaleY(0.3)",
          }}
        />
      ))}
    </div>
  );
}
