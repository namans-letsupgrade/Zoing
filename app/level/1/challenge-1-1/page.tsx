"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Zap, Bot, Flag, CheckCircle, Lightbulb, Shield, XCircle, Play, RotateCcw, ChevronRight } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

type WeaponType = "cursor" | "bolt";

export default function Challenge11Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const setWeapon = useGame((state) => state.setWeapon);
  const addRP = useGame((state) => state.addRP);
  const deductRP = useGame((state) => state.deductRP);

  const [selectedWeapon, setSelectedWeapon] = useState<WeaponType | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showStuckHint, setShowStuckHint] = useState(false);
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const handleSelectWeapon = (weapon: WeaponType) => {
    if (isConfirmed || showStuckHint) return;
    setSelectedWeapon(weapon);
  };

  const handleConfirm = () => {
    if (!selectedWeapon) return;
    setWeapon(selectedWeapon);
    const fromVal = currentRP;
    const toVal = currentRP + 20;
    addRP(20, "Weapon installed");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setIsConfirmed(true);
  };

  const handleStuck = () => {
    if (isConfirmed || showStuckHint) return;
    const fromVal = currentRP;
    const toVal = Math.max(0, currentRP - 10);
    deductRP(10, "Hint used");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setShowStuckHint(true);
  };

  const handleRetry = () => {
    setShowStuckHint(false);
    setSelectedWeapon(null);
    setLastRPUpdate(null);
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/1/challenge-1-2");
    });
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="CHALLENGE 1.1" current={1} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 1.1
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Install Your Weapon ⚔️
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Install your AI-powered development environment and get ready to build.
        </ObjectiveCard>
      </div>

      {/* Conditional Rendering: Main Selection vs Stuck Hint */}
      {!showStuckHint ? (
        <>
          {/* 4 Story Rows */}
          <div className="bg-white border border-zborder rounded-[14px] p-4 mx-4 mt-3 divide-y divide-zborder shadow-sm select-none">
            {/* Row 1 */}
            <div className="flex gap-3 items-start py-3.5 first:pt-0">
              <div className="bg-[#FFE8E8] text-zred w-8 h-8 rounded-[8px] flex items-center justify-center p-1.5 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[15px] text-zdark font-medium leading-relaxed">
                Toing has a 50-person engineering team. You have yourself.
              </span>
            </div>
            {/* Row 2 */}
            <div className="flex gap-3 items-start py-3.5">
              <div className="bg-[#EEE8FF] text-zpurple w-8 h-8 rounded-[8px] flex items-center justify-center p-1.5 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-[15px] text-zdark font-medium leading-relaxed">
                The only way to compete is to code faster than any team &mdash; using AI.
              </span>
            </div>
            {/* Row 3 */}
            <div className="flex gap-3 items-start py-3.5">
              <div className="bg-[#E8FFE8] text-zgreen w-8 h-8 rounded-[8px] flex items-center justify-center p-1.5 shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <span className="text-[15px] text-zdark font-medium leading-relaxed">
                But AI needs a home on your machine.
              </span>
            </div>
            {/* Row 4 */}
            <div className="flex gap-3 items-start py-3.5 last:pb-0">
              <div className="bg-[#F5F5F5] text-zgray w-8 h-8 rounded-[8px] flex items-center justify-center p-1.5 shrink-0">
                <Flag className="w-5 h-5" />
              </div>
              <span className="text-[15px] text-zdark font-medium leading-relaxed">
                Install Cursor or Bolt.new. This is your development environment &mdash; the cockpit you&apos;ll build everything from.{" "}
                <strong className="font-bold">Without it, you&apos;re showing up to a Formula 1 race on a bicycle. 🚲</strong>
              </span>
            </div>
          </div>

          {/* Choose Weapon Title */}
          {!isConfirmed && (
            <h2 className="text-center font-body text-[15px] font-bold text-zdark mt-5 select-none">
              Choose your weapon:
            </h2>
          )}

          {/* Two Weapon Cards */}
          {!isConfirmed && (
            <div className="px-4 mt-3 flex gap-3">
              {/* CURSOR CARD */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelectWeapon("cursor")}
                className={`flex-1 bg-[#111111] rounded-[16px] p-5 flex flex-col items-start cursor-pointer relative overflow-hidden select-none border-2 transition-colors ${
                  selectedWeapon === "cursor" ? "border-zred" : "border-transparent"
                }`}
              >
                {/* Checkmark overlay */}
                {selectedWeapon === "cursor" && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 text-zgreen z-10"
                  >
                    <CheckCircle className="w-6 h-6 text-zgreen fill-white" />
                  </motion.div>
                )}

                {/* White 3D Cube Icon */}
                <div className="w-9 h-9 bg-white rounded-[6px] shadow-[0_4px_12px_rgba(255,255,255,0.45),_inset_0_-2px_4px_rgba(0,0,0,0.3)] flex items-center justify-center font-mono font-black text-zdark text-[16px]">
                  C
                </div>

                <span className="font-display font-black text-[24px] text-white mt-4 leading-none tracking-tight">
                  CURSOR
                </span>
                <span className="text-[12px] text-[#888888] mt-1.5 leading-none font-medium">
                  AI-first IDE
                </span>
                <span className="text-[12px] text-[#888888] mt-1 leading-none font-medium">
                  Built for speed.
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open("https://cursor.sh", "_blank");
                    handleSelectWeapon("cursor");
                  }}
                  className="w-full mt-5 rounded-[10px] h-10 text-[13px] font-bold flex items-center justify-center gap-1 border border-white/20 hover:bg-white/10 text-white focus:outline-none transition-all active:scale-95"
                >
                  <span>🖥️</span> Install Cursor
                </button>
              </motion.div>

              {/* BOLT CARD */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelectWeapon("bolt")}
                className={`flex-1 bg-[#111111] rounded-[16px] p-5 flex flex-col items-start cursor-pointer relative overflow-hidden select-none border-2 transition-colors ${
                  selectedWeapon === "bolt" ? "border-zred" : "border-transparent"
                }`}
              >
                {/* Checkmark overlay */}
                {selectedWeapon === "bolt" && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 text-zgreen z-10"
                  >
                    <CheckCircle className="w-6 h-6 text-zgreen fill-white" />
                  </motion.div>
                )}

                {/* 3D Bolt Icon */}
                <div className="w-9 h-9 bg-white/10 rounded-[8px] flex items-center justify-center text-[#FFD700] text-[20px] font-mono shadow-sm">
                  ⚡
                </div>

                <span className="font-display font-black text-[28px] text-white mt-4 leading-none tracking-tight">
                  bolt<span className="text-[#FFD700]">⚡</span>
                </span>
                <span className="text-[12px] text-[#888888] mt-1.5 leading-none font-medium">
                  Prompt, run, deploy.
                </span>
                <span className="text-[12px] text-[#888888] mt-1 leading-none font-medium">
                  Full-stack in minutes.
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open("https://bolt.new", "_blank");
                    handleSelectWeapon("bolt");
                  }}
                  className="w-full mt-5 rounded-[10px] h-10 text-[13px] font-bold flex items-center justify-center gap-1 border border-white/20 hover:bg-white/10 text-white focus:outline-none transition-all active:scale-95"
                >
                  <span>⚡</span> Install Bolt.new
                </button>
              </motion.div>
            </div>
          )}

          {/* Stuck Link */}
          {!isConfirmed && (
            <button
              onClick={handleStuck}
              className="text-[13px] text-zgray hover:underline text-center block mt-4 font-semibold cursor-pointer w-full select-none focus:outline-none"
            >
              Stuck?
            </button>
          )}

          {/* Pro Tip Card */}
          {!isConfirmed && (
            <motion.div
              {...fadeUp(0.1)}
              className="mx-4 mt-4 bg-[#FFF0EE] rounded-[14px] p-4 flex gap-3 border border-[#FFD0C8] shadow-sm select-none"
            >
              <Lightbulb className="w-5 h-5 text-zred shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[11px] text-zred tracking-wider uppercase leading-none">
                  PRO TIP
                </span>
                <p className="text-[13px] text-zgray font-medium mt-1.5 leading-relaxed">
                  Both are powerful. Pick what feels right and own it. You can&apos;t switch mid-mission.
                </p>
              </div>
            </motion.div>
          )}
        </>
      ) : (
        /* STUCK HINT STATE */
        <>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#FFF8F5] border border-[#FFD0C8] rounded-[14px] p-4 mx-4 mt-3 shadow-sm select-none"
          >
            {/* Header with -10 RP and status */}
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [-10, 10, -10, 10, 0] }}
                transition={{ duration: 0.5, repeat: 2 }}
                className="text-zred shrink-0"
              >
                <XCircle className="w-9 h-9" />
              </motion.div>
              <h3 className="font-body font-bold text-[16px] text-zred flex-1">
                Stuck?
              </h3>
              <div className="flex flex-col items-end">
                <span className="font-display font-bold text-[16px] text-zred leading-none">
                  -10 RP
                </span>
                <span className="text-[11px] text-zmuted uppercase tracking-wider mt-0.5 leading-none font-bold">
                  Hint used
                </span>
              </div>
            </div>

            <p className="text-[13.5px] text-zgray font-medium leading-relaxed mt-2.5">
              No worries. You&apos;re not alone. Ankit Bhai just dropped this in your DMs 👋
            </p>

            {/* ANKIT DM CARD */}
            <div className="bg-white rounded-[12px] p-3 mt-3 flex items-start gap-3 border border-zborder shadow-sm">
              <div className="shrink-0">
                {/* Ankit character avatar */}
                <div className="w-11 h-11 bg-[#FFF8EC] border border-[#FFE8C0] text-[#D4900A] text-[16px] rounded-full flex items-center justify-center font-display font-bold">
                  AB
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-body font-bold text-[14px] text-zdark leading-none">
                    Ankit Bhai
                  </span>
                  <span className="font-body text-[11px] text-zgray leading-none truncate font-medium">
                    Engineering &bull; Zomato
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-zdark leading-relaxed font-medium">
                  Hey! New to Cursor? I got you. Here&apos;s a quick 4-min walkthrough to get you up and running.
                </p>
              </div>

              {/* Resource Button */}
              <button
                onClick={() => window.open("https://www.youtube.com", "_blank")}
                className="border border-zred text-zred text-[11px] font-bold rounded-full px-3 py-1.5 flex gap-1 items-center shrink-0 cursor-pointer hover:bg-zred-light transition-all active:scale-95 focus:outline-none"
              >
                <Play className="w-3 h-3 fill-zred" />
                <span>Resource 4:02</span>
              </button>
            </div>

            {/* Stuck Actions */}
            <div className="mt-4 flex items-center justify-between border-t border-[#FFD0C8] pt-3 select-none">
              <span className="text-[13px] text-zgray font-semibold leading-none">
                Watch the resource and try again.
              </span>
              <button
                onClick={handleRetry}
                className="flex items-center gap-1.5 px-3.5 py-2 border border-zdark text-zdark font-semibold text-[13px] rounded-full hover:bg-zred-light active:scale-95 transition-all focus:outline-none"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Challenge</span>
              </button>
            </div>
          </motion.div>

          {/* Stuck RP Update count animation */}
          {lastRPUpdate && (
            <div className="mt-4">
              <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="HINT CHARGE" />
            </div>
          )}
        </>
      )}

      {/* RP display bar */}
      {!isConfirmed && (
        <div className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] px-4 py-3 flex justify-between items-center shadow-sm select-none">
          <div className="flex items-center gap-1.5 text-zred">
            <div className="relative w-5 h-5 flex items-center justify-center">
              <Shield className="w-5 h-5 text-zred fill-zred/10" />
              <span className="absolute text-[8px] font-bold text-zred mt-[-1px]">&#9733;</span>
            </div>
            <span className="font-display font-bold text-[18px] leading-none">
              RP: {currentRP}
            </span>
          </div>
          <span className="text-[13px] text-zgray font-medium italic font-body leading-none">
            Keep building. Make her proud.
          </span>
        </div>
      )}

      {/* Success Done Card and Continue Info */}
      {isConfirmed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4 select-none"
        >
          {/* DONE CARD */}
          <div className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between mx-4 mt-4 shadow-sm">
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="text-zgreen shrink-0"
              >
                <CheckCircle className="w-12 h-12 fill-[#E8F8EE]" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-body font-bold text-[15px] text-zdark leading-none">
                  Did you install it?
                </span>
                <div className="mt-2 shrink-0">
                  <span className="bg-zgreen text-white text-[10px] font-bold rounded-full px-2.5 py-0.5 uppercase tracking-wider">
                    Done
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +20 RP
              </span>
              <span className="text-[11px] text-zgray mt-1 leading-none font-semibold">
                Great! Let&apos;s continue.
              </span>
            </div>
          </div>

          {/* RP Update Badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="WEAPON SECURED" />
          )}

          {/* WHAT'S NEXT CARD */}
          <div className="mx-4 bg-white border border-zborder rounded-[14px] p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 bg-[#F0EEFF] text-zpurple rounded-full p-2 flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5 text-zpurple transform rotate-90" />
            </div>
            <div className="flex flex-col">
              <span className="font-body font-bold text-[11px] text-zpurple tracking-wider uppercase leading-none">
                What&apos;s next?
              </span>
              <span className="font-body font-semibold text-[15px] text-zdark mt-0.5">
                Challenge 1.2 &mdash; Prove It Works
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-zred ml-auto" />
          </div>
        </motion.div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <AnimatePresence mode="wait">
          {showStuckHint ? (
            <motion.div
              key="stuck-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
            >
              <CTAButton
                label="Retry Challenge 1.1"
                onClick={handleRetry}
              />
            </motion.div>
          ) : isConfirmed ? (
            <motion.div
              key="continue-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CTAButton
                label="Continue to Challenge 1.2"
                onClick={handleContinue}
              />
            </motion.div>
          ) : (
            selectedWeapon && (
              <motion.div
                key="confirm-cta"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
              >
                <CTAButton
                  label={`Confirm: I chose ${selectedWeapon === "cursor" ? "Cursor" : "Bolt.new"}`}
                  onClick={handleConfirm}
                />
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
