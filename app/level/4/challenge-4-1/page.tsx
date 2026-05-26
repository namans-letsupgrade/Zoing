"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Shield, GitBranch, RotateCcw } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge41Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);
  const deductRP = useGame((state) => state.deductRP);

  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showStuckHint, setShowStuckHint] = useState(false);
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const handleConfirm = () => {
    const fromVal = currentRP;
    const toVal = Math.min(1000, currentRP + 30);
    addRP(30, "Repository pushed to GitHub");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setIsConfirmed(true);
  };

  const handleStuck = () => {
    if (isConfirmed || showStuckHint) return;
    const fromVal = currentRP;
    const toVal = Math.max(0, currentRP - 10);
    deductRP(10, "GitHub hint used");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setShowStuckHint(true);
  };

  const handleRetry = () => {
    setShowStuckHint(false);
    setLastRPUpdate(null);
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/4/challenge-4-2");
    });
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="CHALLENGE 4.1" current={4} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 4.1
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Give It a Home (GitHub) 🐙
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Initialize a git repository named &ldquo;zoing-app&rdquo; and push your codebase to GitHub.
        </ObjectiveCard>
      </div>

      {!showStuckHint ? (
        <>
          {/* Story text */}
          <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
            <div className="flex gap-3 items-start">
              <div className="bg-zred-light text-zred w-9 h-9 rounded-[8px] flex items-center justify-center p-1.5 shrink-0">
                <GitBranch className="w-5.5 h-5.5" />
              </div>
              <div className="flex flex-col">
                <p className="text-[14.5px] text-zdark font-medium leading-relaxed">
                  Your product is real. But it lives nowhere the world can reach it. It&apos;s sitting locked on your laptop. Let&apos;s publish the code to GitHub so we can link it to live servers.
                </p>
                <span className="text-[12px] text-zgray font-semibold mt-2.5">
                  Repo Target: github.com/yourusername/zoing-app
                </span>
              </div>
            </div>
          </div>

          {/* Stuck Link */}
          {!isConfirmed && (
            <button
              onClick={handleStuck}
              className="text-[13px] text-zgray hover:underline text-center block mt-6 font-semibold cursor-pointer w-full select-none focus:outline-none"
            >
              Stuck pushing code?
            </button>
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
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [-10, 10, -10, 10, 0] }}
                transition={{ duration: 0.5, repeat: 2 }}
                className="text-zred shrink-0"
              >
                <XCircle className="w-9 h-9" />
              </motion.div>
              <h3 className="font-body font-bold text-[16px] text-zred flex-1">
                Git Push Issues?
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
              Ankit Bhai just dropped this setup advice in your DMs:
            </p>

            {/* ANKIT DM CARD */}
            <div className="bg-white rounded-[12px] p-3 mt-3 flex items-start gap-3 border border-zborder shadow-sm">
              <div className="shrink-0 font-display font-bold w-11 h-11 bg-[#FFF1D0] text-[#D4900A] rounded-full flex items-center justify-center">
                AB
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-body font-bold text-[14px] text-zdark leading-none">
                    Ankit Bhai
                  </span>
                  <span className="font-body text-[11px] text-zgray leading-none truncate font-medium">
                    VP of Growth &bull; Zomato
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-zdark leading-relaxed font-semibold">
                  &ldquo;To push your app to GitHub quickly, ask the AI: &apos;Create a github repository push workflow, initialize git, set remote to github.com/username/zoing-app, stage all files, commit with -m &quot;initial commit&quot; and push to main branch&apos;. It will run the CLI commands for you!&rdquo;
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 flex items-center justify-between border-t border-[#FFD0C8] pt-3 select-none">
              <span className="text-[13px] text-zgray font-semibold leading-none">
                Verify repository connection and try again.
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

      {/* Done Card */}
      {isConfirmed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4 select-none"
        >
          <div className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between mx-4 mt-4 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-12 h-12 text-zgreen shrink-0 fill-[#E8F8EE]" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[15px] text-zdark leading-none">
                  Code Pushed!
                </span>
                <div className="mt-2 shrink-0">
                  <span className="bg-zgreen text-white text-[10px] font-bold rounded-full px-2.5 py-0.5 uppercase tracking-wider">
                    SUCCESS
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +30 RP
              </span>
              <span className="text-[11px] text-zgray mt-1 leading-none font-semibold">
                Perfect! Let&apos;s publish live.
              </span>
            </div>
          </div>

          {/* RP Update Badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="CODE SECURED" />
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
            Backup code. Sync branches.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <AnimatePresence mode="wait">
          {showStuckHint ? (
            <CTAButton
              label="Retry Challenge 4.1"
              onClick={handleRetry}
            />
          ) : isConfirmed ? (
            <CTAButton
              label="Continue to Challenge 4.2"
              onClick={handleContinue}
            />
          ) : (
            <CTAButton
              label="I Pushed Code to GitHub"
              onClick={handleConfirm}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
