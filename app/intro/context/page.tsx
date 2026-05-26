"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { TrendingDown, Phone, Users, Crosshair, User } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function CrisisContextPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/intro/characters");
    });
  };

  const slideUpVariant = (delay: number) => ({
    initial: { opacity: 0, y: 36 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  const rowVariant = (delay: number) => ({
    initial: { opacity: 0, x: -24 },
    animate: { opacity: 1, x: 0 },
    transition: { delay, duration: 0.4, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body">
      {/* Header */}
      <GameHeader showRP={false} />

      {/* Mission Progress */}
      <MissionProgress label="MISSION START" current={2} total={7} />

      {/* Content Body */}
      <div className="pb-32">
        {/* DARK IMAGE CARD */}
        <motion.div
          {...slideUpVariant(0.2)}
          className="mx-4 mt-4 rounded-[18px] overflow-hidden relative min-h-[360px] p-6 shadow-2xl flex flex-col justify-between"
          style={{
            background: "linear-gradient(135deg, #1A0000 0%, #0D0000 50%, #1A0000 100%)",
          }}
        >
          {/* GSAP / SVG Animated Stock Line */}
          {mounted && (
            <svg
              className="absolute inset-0 w-full h-full z-0 opacity-20 pointer-events-none"
              preserveAspectRatio="none"
            >
              <polyline
                points="0,120 60,110 120,140 180,180 240,210 300,280 380,260 430,300"
                stroke="#FF3008"
                strokeWidth="4"
                fill="none"
                strokeDasharray="500"
                strokeDashoffset="500"
                className="draw-path"
              />
            </svg>
          )}

          {/* Top Info Display */}
          <div className="relative z-10 flex justify-between items-start w-full">
            {/* Header Text */}
            <div className="flex flex-col">
              <span className="font-display font-bold text-[36px] text-white leading-tight">
                It&apos;s not just
              </span>
              <span className="font-display font-black text-[36px] text-zred leading-tight">
                another day.
              </span>
            </div>

            {/* Zomato Stock Badge */}
            <div className="bg-[#0A0A0A] bg-opacity-70 border border-[#222222] rounded-[10px] p-2.5 text-center shrink-0">
              <span className="block font-body font-bold text-white text-[13px] leading-none">
                zomato
              </span>
              <span className="block text-[#888888] text-[9px] font-bold tracking-wider mt-1 uppercase leading-none">
                MARKET PRE-OPEN
              </span>
              <div className="flex items-center justify-center gap-1 mt-1.5">
                <span className="font-display font-black text-[24px] text-zred leading-none">
                  -4.02%
                </span>
                <span className="text-zred text-[16px] leading-none">&darr;</span>
              </div>
            </div>
          </div>

          {/* Middle Bullet Rows */}
          <div className="relative z-10 mt-6 space-y-4">
            {/* ROW 1 */}
            <motion.div {...rowVariant(0.4)} className="flex gap-3 items-start">
              <div className="w-8 h-8 bg-zred bg-opacity-20 rounded-[8px] p-1.5 flex items-center justify-center shrink-0 text-zred">
                <TrendingDown className="w-5 h-5" />
              </div>
              <span className="text-white font-body text-[14px] leading-relaxed">
                Zomato&apos;s stock{" "}
                <span className="font-bold text-zred">dropped 4%</span> before the
                market even opened.
              </span>
            </motion.div>

            {/* ROW 2 */}
            <motion.div {...rowVariant(0.55)} className="flex gap-3 items-start">
              <div className="w-8 h-8 bg-zred bg-opacity-20 rounded-[8px] p-1.5 flex items-center justify-center shrink-0 text-zred">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-white font-body text-[14px] leading-relaxed">
                Deepinder&apos;s phone hasn&apos;t stopped{" "}
                <span className="font-bold text-zred">ringing.</span>
              </span>
            </motion.div>

            {/* ROW 3 */}
            <motion.div {...rowVariant(0.7)} className="flex gap-3 items-start">
              <div className="w-8 h-8 bg-zred bg-opacity-20 rounded-[8px] p-1.5 flex items-center justify-center shrink-0 text-zred">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-white font-body text-[14px] leading-relaxed">
                The board wants a response by{" "}
                <span className="font-bold text-zred">end of week.</span>
              </span>
            </motion.div>
          </div>

          {/* RED PILL bottom badge */}
          <div className="relative z-10 mt-6 bg-zred rounded-[12px] p-4 flex gap-3 items-center shadow-md">
            <Crosshair className="w-5 h-5 text-white shrink-0" />
            <div className="flex flex-col">
              <span className="text-white text-[13px] opacity-80 leading-none">
                Not a press statement.
              </span>
              <span className="text-white font-bold text-[20px] leading-none mt-1.5">
                A product.
              </span>
            </div>
          </div>
        </motion.div>

        {/* PLAYER INTRO CARD */}
        <motion.div
          {...slideUpVariant(0.4)}
          className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 flex gap-3 items-start relative overflow-hidden shadow-sm"
        >
          {/* Mumbai Skyline SVG Silhouette */}
          <svg
            className="absolute right-0 bottom-0 w-28 h-12 text-zred opacity-5 pointer-events-none"
            viewBox="0 0 100 40"
            fill="currentColor"
          >
            <rect x="0" y="20" width="10" height="20" />
            <rect x="15" y="10" width="12" height="30" />
            <rect x="32" y="15" width="10" height="25" />
            <rect x="47" y="5" width="15" height="35" />
            <rect x="67" y="18" width="10" height="22" />
            <rect x="82" y="12" width="14" height="28" />
          </svg>

          {/* User Icon Avatar */}
          <div className="w-14 h-14 rounded-full bg-[#E8EEF5] flex items-center justify-center shrink-0">
            <User className="w-6 h-6 text-zgray" />
          </div>

          {/* Content */}
          <div className="text-[14px] text-zgray leading-[1.8] relative z-10">
            And you —{" "}
            <span className="font-bold text-zred">
              Agent {playerName || "Ayush"}
            </span>{" "}
            — just walked into Zomato&apos;s Mumbai office for your first day as an
            intern.
          </div>
        </motion.div>

        {/* MISSION BLOCK */}
        <motion.div
          {...slideUpVariant(0.6)}
          className="text-center mt-6 flex flex-col items-center px-6"
        >
          <span className="text-[36px] select-none">🚀</span>
          <span className="font-body font-black text-[20px] text-zdark mt-2 leading-none">
            This is your mission.
          </span>
          <span className="font-body text-[14px] text-zgray mt-2 leading-relaxed">
            Build <span className="font-bold text-zred">Zoing.</span> Fast.
            Before it&apos;s too late.
          </span>
        </motion.div>
      </div>

      {/* STICKY BOTTOM */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Continue the mission"
          onClick={handleContinue}
        />
      </div>
    </div>
  );
}
