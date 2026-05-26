"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, RefreshCw, XCircle } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import CharacterAvatar from "@/components/CharacterAvatar";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function RejectedEndingPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);
  const currentRP = useGame((state) => state.currentRP);
  const resetGame = useGame((state) => state.reset);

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
      {/* Header */}
      <GameHeader showRP={false} />

      <div className="px-4 pt-6 select-none flex flex-col items-center">
        {/* Fail Icon container */}
        <div className="bg-[#FFF0EE] rounded-full w-[72px] h-[72px] flex items-center justify-center border-2 border-zred shadow-sm">
          <XCircle className="w-10 h-10 text-zred" />
        </div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-display font-black text-[38px] text-zred leading-none mt-4 text-center uppercase tracking-tight"
        >
          Mission Failed
        </motion.h1>
        <span className="text-[12px] text-zred font-bold tracking-widest uppercase mt-1 font-mono">
          Below Performance Floor
        </span>

        {/* Priya termination card */}
        <motion.div
          {...slideUp(0.1)}
          className="w-full bg-white border-2 border-zred rounded-[20px] p-5 relative overflow-hidden mt-6 shadow-md"
        >
          <div className="relative z-10 flex flex-col items-start pr-16 w-full">
            <span className="font-display font-black text-[44px] text-zred leading-none">
              {currentRP} RP
            </span>
            <span className="font-body font-bold text-[12px] text-zred tracking-wider uppercase mt-1">
              INSUFFICIENT RATING
            </span>
            <p className="text-[14.5px] text-zdark leading-[1.8] font-medium mt-4 border-l-[3px] border-zred pl-3.5 italic">
              &ldquo;We have tallied your metrics, Agent {playerName || "Ayush"}. Unfortunately, with {currentRP} RP, you did not meet the performance floors required by Zomato. We have to let you go. Toing won this round, but this industry moves fast. Good luck with your next sprint.&rdquo;
            </p>
          </div>

          {/* Absolute avatar & pill */}
          <div className="absolute right-3.5 bottom-12 z-10">
            <CharacterAvatar character="priya" size={64} />
          </div>
          <div className="bg-zred text-white text-[9px] font-bold rounded-full px-3 py-1 absolute right-2 bottom-2 z-10 shadow-sm uppercase tracking-wider">
            PRIYA KAPOOR &bull; HR
          </div>
        </motion.div>

        {/* Advice Box */}
        <motion.div
          {...slideUp(0.2)}
          className="w-full bg-white border border-zborder rounded-[14px] p-4 mt-3 flex items-center gap-3 shadow-sm"
        >
          <div className="bg-zred-light p-2.5 rounded-full text-zred shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-body font-bold text-[13px] text-zred uppercase tracking-wide">
              TRY AGAIN
            </span>
            <p className="text-[12.5px] text-zgray font-medium mt-0.5 leading-relaxed">
              Every choice matters. Avoid stuck penalties, answer manager huddles with detailed explanations, and select correct weapon/database configurations to keep your RP high.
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
