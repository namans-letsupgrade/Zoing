"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Lightbulb, CheckCircle2, XCircle, RotateCcw, AlertTriangle } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge21Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);
  const deductRP = useGame((state) => state.deductRP);

  const [copied, setCopied] = useState(false);
  const [outcome, setOutcome] = useState<"success" | "fail" | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showStuckHint, setShowStuckHint] = useState(false);
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const promptText = `Build a high-converting, mobile-responsive landing page for ZOING — Zomato's brand new ultra-fast 8-minute food delivery service. Features modern aesthetics, glassmorphism, bold Barlow Condensed display styling, dynamic delivery countdowns, and quick actions to place a test order. Keep it clean and ready to launch.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSelectOutcome = (selected: "success" | "fail") => {
    if (isConfirmed || showStuckHint) return;
    setOutcome(selected);
  };

  const handleConfirm = () => {
    if (!outcome) return;
    
    const fromVal = currentRP;
    if (outcome === "success") {
      const toVal = Math.min(1000, currentRP + 30);
      addRP(30, "Initial page generated");
      setLastRPUpdate({ from: fromVal, to: toVal });
      setIsConfirmed(true);
    } else {
      const toVal = Math.max(0, currentRP - 10);
      deductRP(10, "Debugging hint");
      setLastRPUpdate({ from: fromVal, to: toVal });
      setShowStuckHint(true);
    }
  };

  const handleRetry = () => {
    setShowStuckHint(false);
    setOutcome(null);
    setLastRPUpdate(null);
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/2/challenge-2-2");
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
      <MissionProgress label="CHALLENGE 2.1" current={2} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 2.1
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          One Prompt. One Page. 🚀
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Generate the initial draft of the ZOING landing page using a single AI prompt.
        </ObjectiveCard>
      </div>

      {/* Content Body */}
      {!showStuckHint ? (
        <>
          {/* Insight Card */}
          <motion.div
            {...fadeUp(0.1)}
            className="mx-4 mt-4 bg-[#F0EEFF] border border-[#D8D0FF] rounded-[14px] p-4 flex gap-3 shadow-sm select-none"
          >
            <Lightbulb className="w-5 h-5 text-zpurple shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="font-body font-bold text-[11px] text-zpurple tracking-wider uppercase leading-none">
                INSIGHT: SPEED VS PERFECTION
              </span>
              <p className="text-[13px] text-zgray font-medium mt-1.5 leading-relaxed">
                Starting with a comprehensive, single-prompt skeleton is <strong className="text-zpurple">10x faster</strong> than building component-by-component. Get something visual up instantly, then edit.
              </p>
            </div>
          </motion.div>

          {/* Prompt Card */}
          <motion.div
            {...fadeUp(0.2)}
            className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] font-bold text-zgray uppercase tracking-wider">
                COPY & RUN THIS PROMPT
              </span>
              {copied && (
                <span className="text-[11px] font-bold text-zgreen bg-zgreen-bg px-2 py-0.5 rounded-full">
                  Copied! ✓
                </span>
              )}
            </div>

            <div className="relative bg-[#F9F9F9] border border-zborder rounded-[10px] p-3 text-[13.5px] font-mono text-zgray leading-relaxed pr-10 select-all">
              {promptText}
              <button
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 text-zgray hover:text-zdark shrink-0 p-1 rounded hover:bg-zborder transition-colors cursor-pointer focus:outline-none"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-zgreen" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

          {/* Tell Us Outcome Header */}
          {!isConfirmed && (
            <h2 className="text-center font-body text-[15px] font-bold text-zdark mt-5 select-none">
              Run the prompt, then tell us what happened:
            </h2>
          )}

          {/* Selection Cards */}
          {!isConfirmed && (
            <div className="px-4 mt-3 flex gap-3 select-none">
              {/* SUCCESS CARD */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectOutcome("success")}
                className={`flex-1 bg-white rounded-[16px] p-4 flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden border-2 transition-all shadow-sm ${
                  outcome === "success" ? "border-zgreen bg-zgreen-bg/30" : "border-zborder"
                }`}
              >
                {outcome === "success" && (
                  <div className="absolute top-2.5 right-2.5 text-zgreen">
                    <CheckCircle2 className="w-5 h-5 text-zgreen fill-white" />
                  </div>
                )}
                <div className="w-10 h-10 bg-zgreen-bg text-zgreen rounded-full flex items-center justify-center mb-2">
                  🚀
                </div>
                <span className="font-display font-black text-[18px] text-zdark leading-none uppercase">
                  Page Appeared
                </span>
                <span className="text-[11px] text-zgray font-medium mt-1 leading-normal">
                  It generated the landing page successfully.
                </span>
              </motion.div>

              {/* FAIL CARD */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectOutcome("fail")}
                className={`flex-1 bg-white rounded-[16px] p-4 flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden border-2 transition-all shadow-sm ${
                  outcome === "fail" ? "border-zred bg-zred-light/35" : "border-zborder"
                }`}
              >
                {outcome === "fail" && (
                  <div className="absolute top-2.5 right-2.5 text-zred">
                    <AlertTriangle className="w-5 h-5 text-zred fill-white" />
                  </div>
                )}
                <div className="w-10 h-10 bg-zred-light text-zred rounded-full flex items-center justify-center mb-2">
                  🛑
                </div>
                <span className="font-display font-black text-[18px] text-zdark leading-none uppercase">
                  Nothing Happened
                </span>
                <span className="text-[11px] text-zgray font-medium mt-1 leading-normal">
                  Blank screen, errors, or bundler crashed.
                </span>
              </motion.div>
            </div>
          )}

          {/* Stuck disclaimer footer */}
          {!isConfirmed && (
            <span className="text-[12px] text-zmuted text-center block mt-4 select-none">
              Need help? Selecting &ldquo;Nothing Happened&rdquo; charges 10 RP.
            </span>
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
                Blank Screen?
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
              Don&apos;t panic! Ankit Bhai just dropped this debugging advice in your DMs:
            </p>

            {/* ANKIT DM CARD */}
            <div className="bg-white rounded-[12px] p-3 mt-3 flex items-start gap-3 border border-zborder shadow-sm">
              <div className="shrink-0">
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
                    VP of Growth &bull; Zomato
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-zdark leading-relaxed font-semibold">
                  &ldquo;WebGL / R3F Canvas components crash SSR! Wrap them in dynamic imports with ssr: false, and verify that Tailwind config contains all theme colors like &apos;zred&apos; exactly.&rdquo;
                </p>
              </div>
            </div>

            {/* Stuck Actions */}
            <div className="mt-4 flex items-center justify-between border-t border-[#FFD0C8] pt-3 select-none">
              <span className="text-[13px] text-zgray font-semibold leading-none">
                Adjust your imports and try again.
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
                <CheckCircle2 className="w-12 h-12 fill-[#E8F8EE]" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-body font-bold text-[15px] text-zdark leading-none">
                  Page generated!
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
                Perfect! Move to styling.
              </span>
            </div>
          </div>

          {/* RP Update Badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="PROMPT DEPLOYED" />
          )}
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
                label="Retry Challenge 2.1"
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
                label="Continue to Challenge 2.2"
                onClick={handleContinue}
              />
            </motion.div>
          ) : (
            outcome && (
              <motion.div
                key="confirm-cta"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
              >
                <CTAButton
                  label="Confirm Outcome"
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
