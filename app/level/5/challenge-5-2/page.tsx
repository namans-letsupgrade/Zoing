"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Copy, Check, CheckCircle2, Shield } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge52Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const featureChoice = useGame((state) => state.featureChoice);
  const addRP = useGame((state) => state.addRP);

  const [copied, setCopied] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const chatbotPrompt = `Add an AI chatbot to this page that answers questions about ZOING — Zomato's 8-minute delivery app.`;
  const trackerPrompt = `Add an interactive 8-minute demo delivery tracker card to this page showing live map paths and milestone completion steps.`;

  const promptText = featureChoice === "chatbot" ? chatbotPrompt : trackerPrompt;

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirm = () => {
    const fromVal = currentRP;
    const toVal = Math.min(1000, currentRP + 30);
    addRP(30, "Mockup feature added");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setIsConfirmed(true);
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/5/challenge-5-3");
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
      <MissionProgress label="CHALLENGE 5.2" current={5} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 5.2
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Build the Feature 🏗️
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Use AI to build and deploy your selected {featureChoice === "chatbot" ? "AI Chatbot" : "Order Tracker"} module.
        </ObjectiveCard>
      </div>

      {/* Story text */}
      <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
        <p className="text-[14.5px] text-zgray font-medium leading-relaxed">
          {featureChoice === "chatbot"
            ? "Users have questions before they commit. Adding a real-time AI helper builds trust and clears delivery doubts."
            : "Users want to know exactly where their food is. Adding a live tracker card gives them immediate feedback."}
        </p>
      </div>

      {!isConfirmed && (
        <>
          {/* Prompt card */}
          <motion.div
            {...slideUp(0.1)}
            className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] font-bold text-zgray uppercase tracking-wider">
                COPY AND RUN THE FEATURE PROMPT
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

          {/* Ankit DM tips */}
          <motion.div
            {...slideUp(0.2)}
            className="mx-4 mt-3 bg-[#FFF8EC] border border-[#FFE8C0] rounded-[14px] p-4 flex gap-3 shadow-sm select-none"
          >
            <div className="shrink-0 mt-0.5 font-display font-bold w-11 h-11 bg-[#FFF1D0] text-[#D4900A] rounded-full flex items-center justify-center">
              AB
            </div>
            <div className="flex flex-col">
              <span className="font-body font-bold text-[11px] text-[#D4900A] tracking-wider uppercase leading-none">
                ANKIT BHAI &bull; GROWTH
              </span>
              <p className="text-[13px] text-zgray font-medium mt-1.5 leading-relaxed">
                {featureChoice === "chatbot" ? (
                  <>
                    &ldquo;Hey! To connect the chatbot interface to OpenAI, go to <strong className="text-zdark">platform.openai.com &rarr; API keys</strong> and create a test key. It takes about 2 minutes.&rdquo;
                  </>
                ) : (
                  <>
                    &ldquo;Hey! To build the tracker without maps, tell the AI to mock the GPS coordinate list and use a JavaScript <strong className="text-zdark">setInterval</strong> to tick delivery milestones every few seconds.&rdquo;
                  </>
                )}
              </p>
            </div>
          </motion.div>
        </>
      )}

      {/* Done State */}
      {isConfirmed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4 select-none"
        >
          {/* Success card */}
          <div className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between mx-4 mt-4 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-12 h-12 text-zgreen shrink-0 fill-[#E8F8EE]" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[15px] text-zdark leading-none">
                  {featureChoice === "chatbot" ? "AI Chatbot Added!" : "Order Tracker Added!"}
                </span>
                <div className="mt-2 shrink-0">
                  <span className="bg-zgreen text-white text-[10px] font-bold rounded-full px-2.5 py-0.5 uppercase tracking-wider">
                    MODULE DEPLOYED
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +30 RP
              </span>
              <span className="text-[11px] text-zgray mt-1 leading-none font-semibold">
                Perfect! Let&apos;s run checks.
              </span>
            </div>
          </div>

          {/* RP Update badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="FEATURE INTEGRATED" />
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
            Interact. Engage. Verify.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        {isConfirmed ? (
          <CTAButton
            label="Continue to Challenge 5.3"
            onClick={handleContinue}
          />
        ) : (
          <CTAButton
            label="I Deployed the Feature"
            onClick={handleConfirm}
          />
        )}
      </div>
    </div>
  );
}
