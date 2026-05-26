"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, CheckCircle, Code2, FileText } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge73Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);

  const [repoUrl, setRepoUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const handleConfirm = () => {
    const url = repoUrl.trim().toLowerCase();
    const sum = summary.trim();

    if (!url || !sum) {
      setErrorMsg("Please fill in both the GitHub repository link and the executive summary.");
      return;
    }

    if (!url.includes("github.com")) {
      setErrorMsg("Invalid URL. The code link must be a valid github.com repository.");
      return;
    }

    if (sum.length < 20) {
      setErrorMsg("Please write a slightly longer executive summary (at least 20 characters) describing your features.");
      return;
    }

    setErrorMsg("");
    const fromVal = currentRP;
    const toVal = Math.min(1000, currentRP + 40);
    addRP(40, "Delivery package finalized");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setIsConfirmed(true);
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/7/board-call");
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
      <MissionProgress label="CHALLENGE 7.3" current={7} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 7.3
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Final Delivery 📦
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Package your code repository and executive learnings for review by the Zomato Board of Directors.
        </ObjectiveCard>
      </div>

      {!isConfirmed && (
        <div className="space-y-4 mt-4 select-none">
          {/* GitHub Input */}
          <motion.div {...slideUp(0.1)} className="mx-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm">
            <label className="block text-[11px] font-bold text-zgray uppercase tracking-wider mb-2">
              GITHUB REPOSITORY URL
            </label>
            <div className="relative flex items-center">
              <Code2 className="absolute left-3 w-5 h-5 text-zgray shrink-0" />
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/zoing"
                className="w-full pl-10 pr-4 py-3 bg-[#FAF9FF] border border-zborder rounded-[12px] text-[15px] text-zdark font-medium placeholder-zmuted focus:outline-none focus:border-zpurple focus:bg-white transition-all shadow-inner"
              />
            </div>
          </motion.div>

          {/* Executive Summary Input */}
          <motion.div {...slideUp(0.2)} className="mx-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm">
            <label className="block text-[11px] font-bold text-zgray uppercase tracking-wider mb-2">
              EXECUTIVE SUMMARY & LEARNINGS
            </label>
            <div className="relative flex items-start">
              <FileText className="absolute left-3 top-3.5 w-5 h-5 text-zgray shrink-0" />
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe your design choices, database schema, waitlist results, and learnings..."
                className="w-full pl-10 pr-4 py-3 bg-[#FAF9FF] border border-zborder rounded-[12px] text-[15px] text-zdark font-medium placeholder-zmuted focus:outline-none focus:border-zpurple focus:bg-white transition-all shadow-inner min-h-[120px]"
              />
            </div>
            {errorMsg && (
              <span className="block text-[12px] text-zred font-bold mt-2">
                ⚠️ {errorMsg}
              </span>
            )}
          </motion.div>
        </div>
      )}

      {isConfirmed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4 select-none mt-4 animate-fadeIn"
        >
          {/* Success card */}
          <div className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between mx-4 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-12 h-12 text-zgreen shrink-0 fill-[#E8F8EE]" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[15px] text-zdark leading-none">
                  Package Finalized!
                </span>
                <span className="text-[12.5px] text-zgray mt-2 leading-relaxed font-semibold">
                  GitHub repository registered and executive learnings successfully logged. Board call is unlocked.
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end shrink-0">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +40 RP
              </span>
              <span className="text-[11px] text-zgray mt-1 leading-none font-semibold">
                Staged Delivery
              </span>
            </div>
          </div>

          {/* RP Update badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="PITCH PACKAGED" />
          )}
        </motion.div>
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
            Finalize your package.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        {isConfirmed ? (
          <CTAButton
            label="Enter Board Room Huddle"
            onClick={handleContinue}
          />
        ) : (
          <CTAButton
            disabled={!repoUrl.trim() || !summary.trim()}
            label="Submit Pitch Package"
            onClick={handleConfirm}
          />
        )}
      </div>
    </div>
  );
}
