"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Paperclip, 
  CheckCircle, 
  Bot, 
  RefreshCw, 
  ChevronRight,
  Shield,
  Copy,
  Check
} from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge62Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);

  const [copied, setCopied] = useState(false);
  const [beforePreview, setBeforePreview] = useState<string | null>(null);
  const [afterPreview, setAfterPreview] = useState<string | null>(null);
  const [reviewState, setReviewState] = useState<"idle" | "analyzing" | "approved" | "rejected">("idle");
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const beforeInputRef = useRef<HTMLInputElement>(null);
  const afterInputRef = useRef<HTMLInputElement>(null);

  const copywritingPrompt = "Rewrite the hero section copy for Zoing: Role is Growth Copywriter at Zomato. Context is a landing page targeting GenZ in Mumbai. Constraint is strictly max 8 words, plain simple English.";

  const handleCopy = () => {
    navigator.clipboard.writeText(copywritingPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBeforeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setBeforePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAfterUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setAfterPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const runAIReview = async () => {
    if (!beforePreview || !afterPreview) return;

    setReviewState("analyzing");
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulate approval
    const fromVal = currentRP;
    const toVal = Math.min(1000, currentRP + 50);
    addRP(50, "Staging copy updated and verified");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setReviewState("approved");
  };



  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/6/manager-call");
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
      <MissionProgress label="CHALLENGE 6.2" current={6} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 6.2
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Write Sharp Copy ✍️
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Prompt AI using the Zomato formula to rewrite the landing page copy, then deploy it and upload proof.
        </ObjectiveCard>
      </div>

      {reviewState === "idle" && (
        <>
          {/* Story Card */}
          <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
            <p className="text-[14.5px] text-zgray font-medium leading-relaxed">
              Zomato Copy Formula: <strong className="text-zdark">Role</strong> + <strong className="text-zdark">Context</strong> + <strong className="text-zdark">Constraint</strong>.
              Use this prompt on Cursor or Bolt to instantly strip out the corporate talk and make it punchy.
            </p>
          </div>

          {/* Copy Prompt Card */}
          <motion.div
            {...slideUp(0.1)}
            className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] font-bold text-zgray uppercase tracking-wider">
                COPY AND RUN THE COPY PROMPT
              </span>
              {copied && (
                <span className="text-[11px] font-bold text-zgreen bg-zgreen-bg px-2 py-0.5 rounded-full">
                  Copied! ✓
                </span>
              )}
            </div>

            <div className="relative bg-[#F9F9F9] border border-zborder rounded-[10px] p-3 text-[13.5px] font-mono text-zgray leading-relaxed pr-10 select-all">
              {copywritingPrompt}
              <button
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 text-zgray hover:text-zdark shrink-0 p-1 rounded hover:bg-zborder transition-colors cursor-pointer focus:outline-none"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-zgreen" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

          {/* Double Upload Grid */}
          <div className="mx-4 mt-4 grid grid-cols-2 gap-3 select-none">
            {/* Before Upload */}
            <div className="border-dashed border-2 border-[#D8D0FF] bg-[#F8F7FF] rounded-[16px] p-4 text-center flex flex-col items-center justify-center shadow-sm min-h-[160px]">
              {beforePreview ? (
                <div className="w-full flex flex-col items-center">
                  <div className="w-full h-16 rounded-[8px] overflow-hidden border border-zborder">
                    <img src={beforePreview} alt="Before preview" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[10px] text-zgreen font-bold mt-2">Before Uploaded</span>
                </div>
              ) : (
                <>
                  <Paperclip className="w-6 h-6 text-zpurple shrink-0" />
                  <span className="text-[12px] text-zpurple font-bold mt-2">1. Before Screenshot</span>
                  <button
                    onClick={() => beforeInputRef.current?.click()}
                    className="bg-[#F0EEFF] text-zpurple border border-[#D8D0FF] hover:bg-[#E8E5FF] rounded-[8px] px-3 py-1.5 font-bold text-[11px] mt-2.5 transition-all active:scale-95 focus:outline-none"
                  >
                    Select File
                  </button>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                ref={beforeInputRef}
                className="hidden"
                onChange={handleBeforeUpload}
              />
            </div>

            {/* After Upload */}
            <div className="border-dashed border-2 border-[#D8D0FF] bg-[#F8F7FF] rounded-[16px] p-4 text-center flex flex-col items-center justify-center shadow-sm min-h-[160px]">
              {afterPreview ? (
                <div className="w-full flex flex-col items-center">
                  <div className="w-full h-16 rounded-[8px] overflow-hidden border border-zborder">
                    <img src={afterPreview} alt="After preview" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[10px] text-zgreen font-bold mt-2">After Uploaded</span>
                </div>
              ) : (
                <>
                  <Paperclip className="w-6 h-6 text-zpurple shrink-0" />
                  <span className="text-[12px] text-zpurple font-bold mt-2">2. After Screenshot</span>
                  <button
                    onClick={() => afterInputRef.current?.click()}
                    className="bg-[#F0EEFF] text-zpurple border border-[#D8D0FF] hover:bg-[#E8E5FF] rounded-[8px] px-3 py-1.5 font-bold text-[11px] mt-2.5 transition-all active:scale-95 focus:outline-none"
                  >
                    Select File
                  </button>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                ref={afterInputRef}
                className="hidden"
                onChange={handleAfterUpload}
              />
            </div>
          </div>
        </>
      )}

      {/* AI REVIEW ANALYZING STATE */}
      {reviewState === "analyzing" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-4 mt-6 bg-white border border-zborder rounded-[16px] p-6 text-center flex flex-col items-center justify-center shadow-md select-none"
        >
          <div className="w-14 h-14 bg-zpurple-bg text-zpurple rounded-full flex items-center justify-center shrink-0">
            <Bot className="w-7 h-7 animate-bounce text-zpurple" />
          </div>
          <h3 className="font-body font-bold text-[16px] text-zdark mt-3 leading-none">
            AI Review System
          </h3>
          <p className="text-[13px] text-zgray font-medium mt-2 leading-none">
            Parsing copywriting formulas and auditing character counts...
          </p>

          <div className="mt-5 bg-zpurple text-white text-[12px] font-bold rounded-full px-4 py-2 flex gap-1.5 items-center shadow-sm">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Auditing brand voice contrast...</span>
          </div>
        </motion.div>
      )}

      {/* APPROVED RESULT STATE */}
      {reviewState === "approved" && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 select-none"
        >
          {/* Success card */}
          <div className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-5 flex items-center justify-between mx-4 mt-6 shadow-sm">
            <div className="flex gap-3 items-center">
              <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[16px] text-zgreen leading-none">
                  Copy Audited Successfully!
                </span>
                <span className="text-[13px] text-zgray font-medium mt-1.5 leading-tight">
                  Robotic jargon was stripped. Simple, direct English is live.
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +50 RP
              </span>
              <span className="text-[10px] text-zmuted mt-1 uppercase tracking-wider font-bold">
                Challenge 6.2 Complete
              </span>
            </div>
          </div>

          {/* RP Update Badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="STAGING COPY LIVE" />
          )}

          {/* WHATS NEXT CARD */}
          <div className="mx-4 bg-white border border-zborder rounded-[14px] p-4 flex items-center gap-3 shadow-sm cursor-pointer animate-fadeIn" onClick={handleContinue}>
            <div className="w-10 h-10 bg-[#EEF3FF] text-zblue rounded-full p-2.5 flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 text-zblue" />
            </div>
            <div className="flex flex-col">
              <span className="font-body font-bold text-[11px] text-zblue tracking-wider uppercase leading-none">
                WHAT&apos;S NEXT?
              </span>
              <span className="font-body font-semibold text-[15px] text-zdark mt-0.5">
                Nidhi Check-in &mdash; Prompt audit
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-zred ml-auto" />
          </div>
        </motion.div>
      )}

      {/* RP Badge (only before final result) */}
      {reviewState === "idle" && (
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
            Keep it simple. Keep it direct.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        {reviewState === "approved" ? (
          <CTAButton
            label="Continue to Check-in Call"
            onClick={handleContinue}
          />
        ) : (
          <CTAButton
            disabled={!beforePreview || !afterPreview}
            label="I Deployed Copy Screenshots"
            onClick={runAIReview}
          />
        )}
      </div>
    </div>
  );
}
