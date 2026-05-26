"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, CheckCircle2, AlertTriangle } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge61Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);

  const [inputText, setInputText] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const cringeText = "We leverage advanced algorithmic scheduling paradigms to facilitate hyper-local culinary logistics optimization, ensuring expedited nourishment distribution in sub-decaminute intervals.";

  const handleConfirm = () => {
    const query = inputText.toLowerCase().trim();
    if (!query) {
      setErrorMsg("Please identify a cringe phrase or sentence.");
      return;
    }

    // Check if player actually selected part of the cringe text
    const keyWords = ["leverage", "algorithmic", "scheduling", "paradigms", "facilitate", "hyper-local", "culinary", "logistics", "optimization", "expedited", "nourishment", "distribution", "sub-decaminute", "intervals"];
    const matchesCringe = keyWords.some(word => query.includes(word)) || cringeText.toLowerCase().includes(query);

    if (!matchesCringe || query.length < 10) {
      setErrorMsg("That doesn't look like part of the cringe text above. Try copying a robotic phrase like 'algorithmic scheduling paradigms' or 'expedited nourishment distribution'.");
      return;
    }

    setErrorMsg("");
    const fromVal = currentRP;
    const toVal = Math.min(1000, currentRP + 20);
    addRP(20, "Cringe copy audited");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setIsConfirmed(true);
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/6/challenge-6-2");
    });
  };

  const slideUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="CHALLENGE 6.1" current={6} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 6.1
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Identify the Cringe 🤢
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Find and isolate the corporate-jargon phrase that is killing the landing page conversion rate.
        </ObjectiveCard>
      </div>

      {/* Story Card */}
      <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
        <div className="flex gap-2 items-center text-zred mb-2">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">
            Current Staging Copy (Hero Section)
          </span>
        </div>
        <div className="bg-[#FAF9FF] border border-[#E8E5FF] rounded-[10px] p-3 text-[14px] italic text-zdark leading-relaxed select-all">
          &ldquo;{cringeText}&rdquo;
        </div>
      </div>

      {!isConfirmed && (
        <motion.div {...slideUp(0.1)} className="mx-4 mt-3 space-y-3">
          <div className="bg-white border border-zborder rounded-[14px] p-4 shadow-sm">
            <label className="block text-[11px] font-bold text-zgray uppercase tracking-wider mb-2 select-none">
              PASTE THE JARGON / CRINGE PHRASE HERE
            </label>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. algorithmic scheduling paradigms"
              className="w-full px-4 py-3 bg-[#FAF9FF] border border-zborder rounded-[12px] text-[15px] text-zdark font-medium placeholder-zmuted focus:outline-none focus:border-zpurple focus:bg-white transition-all shadow-inner"
            />
            {errorMsg && (
              <span className="block text-[12px] text-zred font-bold mt-2">
                ⚠️ {errorMsg}
              </span>
            )}
          </div>
        </motion.div>
      )}

      {isConfirmed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4 select-none mt-4"
        >
          {/* Success card */}
          <div className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between mx-4 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-12 h-12 text-zgreen shrink-0 fill-[#E8F8EE]" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[15px] text-zdark leading-none">
                  Cringe copy flagged!
                </span>
                <span className="text-[12px] text-zgray mt-2 leading-relaxed font-semibold">
                  Good catch. Deepinder would have fired us on the spot for using &ldquo;sub-decaminute nourishment distribution.&rdquo;
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end shrink-0">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +20 RP
              </span>
              <span className="text-[11px] text-zgray mt-1 leading-none font-semibold">
                Audit approved.
              </span>
            </div>
          </div>

          {/* RP Update badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="JARGON FLAGGED" />
          )}
        </motion.div>
      )}

      {/* RP display bar */}
      {!isConfirmed && (
        <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] px-4 py-3 flex justify-between items-center shadow-sm select-none">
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
            Keep it simple. Keep it direct.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        {isConfirmed ? (
          <CTAButton
            label="Continue to Challenge 6.2"
            onClick={handleContinue}
          />
        ) : (
          <CTAButton
            disabled={!inputText.trim()}
            label="Confirm Copy Issue"
            onClick={handleConfirm}
          />
        )}
      </div>
    </div>
  );
}
