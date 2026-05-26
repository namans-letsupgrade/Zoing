"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Check, 
  Copy, 
  Paperclip, 
  CheckCircle, 
  Bot, 
  RefreshCw, 
  XCircle, 
  RotateCcw, 
  ChevronRight,
  Shield
} from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge22Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);
  const deductRP = useGame((state) => state.deductRP);

  const [prompt1Copied, setPrompt1Copied] = useState(false);
  const [prompt2Copied, setPrompt2Copied] = useState(false);
  
  const [stylesApplied, setStylesApplied] = useState(false);
  const [showUploadZone, setShowUploadZone] = useState(false);
  const [reviewState, setReviewState] = useState<"idle" | "analyzing" | "approved" | "rejected">("idle");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const prompt1 = `Style the hero section using Zomato red (#FF3008) gradient mesh, heavy Barlow Condensed headers, and clean glassmorphism cards for the delivery countdown.`;
  const prompt2 = `Add premium food category grid items with high-quality card layouts, hover micro-animations, and bold DM Sans text for names.`;

  const handleCopyPrompt = (num: number, text: string) => {
    navigator.clipboard.writeText(text);
    if (num === 1) {
      setPrompt1Copied(true);
      setTimeout(() => setPrompt1Copied(false), 2000);
    } else {
      setPrompt2Copied(true);
      setTimeout(() => setPrompt2Copied(false), 2000);
    }
  };

  const handleConfirmStyles = () => {
    const fromVal = currentRP;
    const toVal = Math.min(1000, currentRP + 50);
    addRP(50, "Zomato styling applied");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setStylesApplied(true);
    setShowUploadZone(true);
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    
    // Create preview URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
      runAIReview(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const runAIReview = async (file: File, base64: string) => {
    setReviewState("analyzing");
    
    // Simulate AI analysis delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const shouldFail = file.name.toLowerCase().includes("fail");

    try {
      const response = await fetch("/api/review-screenshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64, filename: file.name }),
      });

      const data = await response.json();

      if (data.success && !shouldFail) {
        const fromVal = currentRP;
        const toVal = Math.min(1000, currentRP + 50);
        addRP(50, "Styling approved by AI");
        setLastRPUpdate({ from: fromVal, to: toVal });
        setReviewState("approved");
      } else {
        const fromVal = currentRP;
        const toVal = Math.max(0, currentRP - 30);
        deductRP(30, "AI rejected design");
        setLastRPUpdate({ from: fromVal, to: toVal });
        setReviewState("rejected");
      }
    } catch {
      const fromVal = currentRP;
      const toVal = Math.max(0, currentRP - 30);
      deductRP(30, "AI review error");
      setLastRPUpdate({ from: fromVal, to: toVal });
      setReviewState("rejected");
    }
  };

  const handleRetryUpload = () => {
    setPreviewUrl(null);
    setReviewState("idle");
    setLastRPUpdate(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/2/manager-call");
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
      <MissionProgress label="CHALLENGE 2.2" current={2} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 2.2
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Make It Feel Like Zomato 🎨
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Polish the layout to reflect Zomato&apos;s identity, featuring premium red typography, category assets, and interactive menus.
        </ObjectiveCard>
      </div>

      {reviewState === "idle" && (
        <>
          {/* Insight Card */}
          <motion.div
            {...slideUp(0.1)}
            className="mx-4 mt-4 bg-[#F0EEFF] border border-[#D8D0FF] rounded-[14px] p-4 flex gap-3 shadow-sm select-none"
          >
            <Sparkles className="w-5 h-5 text-zpurple shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="font-body font-bold text-[11px] text-zpurple tracking-wider uppercase leading-none">
                INSIGHT: TEMPLATE VS PREMIUM
              </span>
              <p className="text-[13px] text-zgray font-medium mt-1.5 leading-relaxed">
                Generic templates fail to build trust. To beat Swiggy&apos;s Toing, we need Zomato&apos;s signature red gradient, custom displays, and micro-interactions.
              </p>
            </div>
          </motion.div>

          {/* Two Prompts Card */}
          <motion.div
            {...slideUp(0.2)}
            className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[11px] font-bold text-zgray uppercase tracking-wider">
                COPY AND APPLY THE STYLING PROMPTS
              </span>
              <span className="text-[11px] font-bold text-zpurple bg-zpurple-bg px-2 py-0.5 rounded-full">
                2/2 Prompts Used
              </span>
            </div>

            {/* Prompt 1 */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[12px] font-bold text-zdark">Prompt 1: Hero & Red Mesh</span>
                {prompt1Copied && (
                  <span className="text-[10px] font-bold text-zgreen">Copied!</span>
                )}
              </div>
              <div className="relative bg-[#F9F9F9] border border-zborder rounded-[10px] p-3 text-[13px] font-mono text-zgray leading-relaxed pr-10 select-all">
                {prompt1}
                <button
                  onClick={() => handleCopyPrompt(1, prompt1)}
                  className="absolute top-2 right-2 text-zgray hover:text-zdark shrink-0 p-1 rounded hover:bg-zborder transition-colors cursor-pointer focus:outline-none"
                >
                  {prompt1Copied ? <Check className="w-3.5 h-3.5 text-zgreen" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Prompt 2 */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[12px] font-bold text-zdark">Prompt 2: Category Grid & Animation</span>
                {prompt2Copied && (
                  <span className="text-[10px] font-bold text-zgreen">Copied!</span>
                )}
              </div>
              <div className="relative bg-[#F9F9F9] border border-zborder rounded-[10px] p-3 text-[13px] font-mono text-zgray leading-relaxed pr-10 select-all">
                {prompt2}
                <button
                  onClick={() => handleCopyPrompt(2, prompt2)}
                  className="absolute top-2 right-2 text-zgray hover:text-zdark shrink-0 p-1 rounded hover:bg-zborder transition-colors cursor-pointer focus:outline-none"
                >
                  {prompt2Copied ? <Check className="w-3.5 h-3.5 text-zgreen" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Styles Applied Confirmation Card */}
          {!stylesApplied && (
            <motion.div
              {...slideUp(0.3)}
              className="mx-4 mt-4 bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between shadow-sm select-none"
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
                <div className="flex flex-col">
                  <span className="font-body font-bold text-[14px] text-zdark leading-none">
                    Applied the styles?
                  </span>
                  <span className="text-[11px] text-zgray font-medium mt-1 leading-none">
                    Confirm to proceed
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display font-bold text-[18px] text-zgreen leading-none">
                  +50 RP
                </span>
                <button
                  onClick={handleConfirmStyles}
                  className="bg-zgreen text-white rounded-full px-4 py-2 text-[13px] font-bold hover:bg-[#156430] transition-all active:scale-95 focus:outline-none"
                >
                  Yes! Applied
                </button>
              </div>
            </motion.div>
          )}

          {/* Double Column Upload and Preview Grid */}
          <AnimatePresence>
            {showUploadZone && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-4 mt-5 grid grid-cols-5 gap-3"
              >
                {/* Upload dashed zone - 3 cols */}
                <div className="col-span-3 border-dashed border-2 border-[#D8D0FF] bg-[#F8F7FF] rounded-[16px] p-4 text-center flex flex-col items-center justify-center shadow-sm select-none">
                  <Paperclip className="w-6 h-6 text-zpurple shrink-0" />
                  <span className="text-[12px] text-zpurple font-bold mt-2">
                    Upload Screenshot
                  </span>
                  <button
                    onClick={handleUploadClick}
                    className="bg-[#F0EEFF] text-zpurple border border-[#D8D0FF] hover:bg-[#E8E5FF] rounded-[8px] px-3 py-2 font-bold text-[12px] mt-3 transition-all active:scale-95 focus:outline-none"
                  >
                    📎 Select File
                  </button>
                  <span className="text-[9.5px] text-zmuted font-semibold mt-2">
                    PNG/JPG. Name file &ldquo;fail&rdquo; to test failure.
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </div>

                {/* Mock Mobile Preview - 2 cols */}
                <div className="col-span-2 border-[2px] border-zdark rounded-[16px] p-2 bg-[#FFF8F5] flex flex-col justify-between shadow-sm relative overflow-hidden select-none aspect-[9/15]">
                  {/* Miniature screen headers */}
                  <div className="flex justify-between items-center text-[7px] text-zmuted font-mono leading-none border-b border-zborder pb-1">
                    <span>2:00 PM</span>
                    <span>100% 🔋</span>
                  </div>

                  {/* App content mockup */}
                  <div className="flex-1 flex flex-col justify-center items-center py-1">
                    {/* Logo */}
                    <div className="flex flex-col items-center">
                      <span className="font-display font-black text-[13px] text-zred leading-none tracking-tight">
                        ZOING
                      </span>
                      <span className="text-[6px] text-zgray mt-[-1px] font-medium leading-none">
                        by zomato
                      </span>
                    </div>

                    {/* Delivery prompt */}
                    <div className="mt-1 bg-zred text-white text-[5px] font-bold rounded-full px-1 py-0.5 leading-none">
                      ⚡ 8-Min Delivery
                    </div>

                    {/* 3x3 category dots */}
                    <div className="mt-2 grid grid-cols-3 gap-1">
                      {[
                        "bg-zred/20", "bg-zgreen/20", "bg-zpurple/20",
                        "bg-zyellow/20", "bg-zblue/20", "bg-zred/20",
                        "bg-zpurple/20", "bg-zgreen/20", "bg-zyellow/20"
                      ].map((bg, idx) => (
                        <div key={idx} className={`w-3.5 h-3.5 rounded-sm ${bg}`} />
                      ))}
                    </div>
                  </div>

                  {/* Home indicator bar */}
                  <div className="w-8 h-[2px] bg-zdark rounded-full mx-auto mt-1" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
            Analyzing layout structures and brand alignment...
          </p>

          <div className="mt-5 bg-zpurple text-white text-[12px] font-bold rounded-full px-4 py-2 flex gap-1.5 items-center shadow-sm">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Verifying colors...</span>
          </div>

          {previewUrl && (
            <div className="mt-5 w-full max-w-[180px] border border-zborder rounded-[10px] overflow-hidden">
              <img
                src={previewUrl}
                alt="Selected brand draft"
                className="max-h-[120px] w-full object-cover"
              />
            </div>
          )}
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
                  Branding Approved!
                </span>
                <span className="text-[13px] text-zgray font-medium mt-1.5 leading-tight">
                  Design looks premium. Ready for user feedback.
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +50 RP
              </span>
              <span className="text-[10px] text-zmuted mt-1 uppercase tracking-wider font-bold">
                Level 2.2 Complete
              </span>
            </div>
          </div>

          {/* RP Update Badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="BRANDING PASSED" />
          )}

          {/* WHATS NEXT CARD */}
          <div className="mx-4 bg-white border border-zborder rounded-[14px] p-4 flex items-center gap-3 shadow-sm cursor-pointer" onClick={handleContinue}>
            <div className="w-10 h-10 bg-[#EEF3FF] text-zblue rounded-full p-2.5 flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 text-zblue" />
            </div>
            <div className="flex flex-col">
              <span className="font-body font-bold text-[11px] text-zblue tracking-wider uppercase leading-none">
                WHAT&apos;S NEXT?
              </span>
              <span className="font-body font-semibold text-[15px] text-zdark mt-0.5">
                Check-in Call &mdash; Standup with Nidhi
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-zred ml-auto" />
          </div>
        </motion.div>
      )}

      {/* REJECTED RESULT STATE */}
      {reviewState === "rejected" && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-6 bg-[#FFF8F5] border border-[#FFD0C8] rounded-[16px] p-5 shadow-sm select-none"
        >
          <div className="flex items-center gap-2">
            <XCircle className="w-9 h-9 text-zred shrink-0" />
            <h3 className="font-body font-bold text-[16px] text-zred flex-1">
              Branding Rejected
            </h3>
            <div className="flex flex-col items-end">
              <span className="font-display font-bold text-[16px] text-zred leading-none">
                -30 RP
              </span>
              <span className="text-[11px] text-zmuted uppercase tracking-wider mt-0.5 leading-none font-bold">
                Review Failed
              </span>
            </div>
          </div>

          <p className="text-[13.5px] text-zgray font-medium leading-relaxed mt-2.5">
            The AI review model detected structural issues. Rohan just messaged you in DMs:
          </p>

          {/* ROHAN DM CARD */}
          <div className="bg-white rounded-[12px] p-3 mt-3 flex items-start gap-3 border border-zborder shadow-sm">
            <div className="shrink-0">
              <div className="w-11 h-11 bg-zred-light border border-zred-light text-zred text-[16px] rounded-full flex items-center justify-center font-display font-bold">
                RT
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-1.5">
                <span className="font-body font-bold text-[14px] text-zdark leading-none">
                  Rohan Taneja
                </span>
                <span className="font-body text-[11px] text-zgray leading-none truncate font-medium">
                  Product Manager &bull; Zomato
                </span>
              </div>
              <p className="mt-2 text-[13px] text-zdark leading-relaxed font-semibold">
                &ldquo;Hey, the Zomato signature red (#FF3008) gradient looks missing, or the display font style isn&apos;t mapped properly. Clean the styling code and re-upload.&rdquo;
              </p>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-4 flex items-center justify-between border-t border-[#FFD0C8] pt-3">
            <span className="text-[12px] text-zgray font-semibold leading-none">
              Correct the styling and upload again.
            </span>
            <button
              onClick={handleRetryUpload}
              className="flex items-center gap-1.5 px-3.5 py-2 border border-zdark text-zdark font-semibold text-[13px] rounded-full hover:bg-zred-light active:scale-95 transition-all focus:outline-none"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry Upload</span>
            </button>
          </div>

          {/* Rejected RP update badge */}
          {lastRPUpdate && (
            <div className="mt-4">
              <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="REVIEW REJECTED" />
            </div>
          )}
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
            Refine it. The details matter.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <AnimatePresence mode="wait">
          {reviewState === "rejected" ? (
            <motion.div
              key="rejected-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
            >
              <CTAButton
                label="Retry Upload"
                onClick={handleRetryUpload}
              />
            </motion.div>
          ) : reviewState === "approved" ? (
            <motion.div
              key="approved-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CTAButton
                label="Continue to Standup Call"
                onClick={handleContinue}
              />
            </motion.div>
          ) : (
            stylesApplied && (
              <motion.div
                key="waiting-upload-cta"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CTAButton
                  label="Select & Upload Brand Draft"
                  onClick={handleUploadClick}
                  variant="secondary"
                />
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
