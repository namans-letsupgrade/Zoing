"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, Sparkles, RefreshCw } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import CharacterAvatar from "@/components/CharacterAvatar";
import CTAButton from "@/components/CTAButton";
import ConfettiBurst from "@/components/three/ConfettiBurst";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function PPOEndingPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);
  const currentRP = useGame((state) => state.currentRP);
  const resetGame = useGame((state) => state.reset);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleRestart = () => {
    resetGame();
    screenTransition(() => {
      router.push("/");
    });
  };

  const slideUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Confetti Burst */}
      <ConfettiBurst trigger={mounted} colors={["#1A7A3A", "#FFD700", "#FFFFFF", "#FF3008"]} />

      {/* Header */}
      <GameHeader showRP={false} />

      <div className="px-4 pt-6 select-none flex flex-col items-center">
        {/* Success Icon container */}
        <div className="bg-[#E8F8EE] rounded-full w-[72px] h-[72px] flex items-center justify-center border-2 border-zgreen shadow-sm">
          <div className="relative w-10 h-10 flex items-center justify-center text-zgreen">
            <Shield className="w-10 h-10 text-zgreen fill-zgreen/10" />
            <span className="absolute text-[15px] font-bold text-zgreen mt-[-2px]">&#9733;</span>
          </div>
        </div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-display font-black text-[40px] text-zgreen leading-none mt-4 text-center uppercase tracking-tight"
        >
          PPO Offered! 🎉
        </motion.h1>
        <span className="text-[12px] text-zgreen font-bold tracking-widest uppercase mt-1 font-mono">
          Pre-Placement Offer Secured
        </span>

        {/* Deepinder Personal Memo Card */}
        <motion.div
          {...slideUp(0.1)}
          className="w-full bg-white border-2 border-zgreen rounded-[20px] p-5 relative overflow-hidden mt-6 shadow-md"
        >
          {/* Confetti dot grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle, #1A7A3A 0px, #1A7A3A 1px, transparent 1.5px, transparent 10px)",
              backgroundSize: "10px 10px",
            }}
          />

          <div className="relative z-10 flex flex-col items-start pr-16 w-full">
            <span className="font-display font-black text-[44px] text-zgreen leading-none">
              {currentRP} RP
            </span>
            <span className="font-body font-bold text-[12px] text-zgreen tracking-wider uppercase mt-1">
              EXCEPTIONAL PERFORMANCE
            </span>
            <p className="text-[14.5px] text-zdark leading-[1.8] font-medium mt-4 border-l-[3px] border-zgreen pl-3.5 italic">
              &ldquo;Welcome to the crew, {playerName || "Builder"}. You shipped under pressure, launched clean database pipelines, and hit {currentRP} RP. You have earned a permanent Software Engineer role at Zomato. Let&apos;s build the future together.&rdquo;
            </p>
          </div>

          {/* Absolute avatar & pill */}
          <div className="absolute right-3.5 bottom-12 z-10">
            <CharacterAvatar character="deepinder" size={72} />
          </div>
          <div className="bg-zgreen text-white text-[9px] font-bold rounded-full px-3 py-1 absolute right-2 bottom-2 z-10 shadow-sm uppercase tracking-wider">
            DEEPINDER GOYAL &bull; FOUNDER
          </div>
        </motion.div>

        {/* Growth Stats Info */}
        <motion.div
          {...slideUp(0.2)}
          className="w-full bg-white border border-zborder rounded-[14px] p-4 mt-3 flex items-center gap-3 shadow-sm"
        >
          <div className="bg-zgreen-bg p-2.5 rounded-full text-zgreen shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-body font-bold text-[13px] text-zgreen uppercase tracking-wide">
              ZOING SPRINT CHAMPION
            </span>
            <p className="text-[12.5px] text-zgray font-medium mt-0.5 leading-relaxed">
              You defeated the competitor Toing, satisfied Deepinder&apos;s copy audits, and set up a perfect server integration.
            </p>
          </div>
        </motion.div>
      </div>

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Restart Internship Journey"
          icon={<RefreshCw className="w-4 h-4 text-white" />}
          onClick={handleRestart}
        />
      </div>
    </div>
  );
}
