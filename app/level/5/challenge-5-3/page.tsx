"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Paperclip, 
  CheckCircle, 
  Bot, 
  RefreshCw, 
  XCircle, 
  RotateCcw, 
  ChevronRight,
  Shield,
  MessageSquare,
  Globe
} from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge53Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const featureChoice = useGame((state) => state.featureChoice);
  const addRP = useGame((state) => state.addRP);
  const deductRP = useGame((state) => state.deductRP);

  const [liveUrl, setLiveUrl] = useState("");
  const [reviewState, setReviewState] = useState<"idle" | "analyzing" | "approved" | "rejected">("idle");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
      runAIReview(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const runAIReview = async (file: File, base64: string) => {
    if (!liveUrl.trim()) {
      alert("Please paste the live deployment URL first.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setReviewState("analyzing");
    
    // Simulate AI analysis delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const shouldFail = file.name.toLowerCase().includes("fail");

    try {
      const response = await fetch("/api/review-screenshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64, filename: file.name, url: liveUrl }),
      });

      const data = await response.json();

      if (data.success && !shouldFail) {
        const fromVal = currentRP;
        const toVal = Math.min(1000, currentRP + 50);
        addRP(50, "Interactive feature verified");
        setLastRPUpdate({ from: fromVal, to: toVal });
        setReviewState("approved");
      } else {
        const fromVal = currentRP;
        const toVal = Math.max(0, currentRP - 30);
        deductRP(30, "AI rejected feature screenshot");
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
      router.push("/level/5/manager-call");
    });
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="CHALLENGE 5.3" current={5} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 5.3
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Test Like a Real User 🧪
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Paste your live Vercel URL and upload a screenshot of your interactive {featureChoice === "chatbot" ? "AI Chatbot" : "Order Tracker"} working live.
        </ObjectiveCard>
      </div>

      {reviewState === "idle" && (
        <>
          {/* Instructions Card */}
          <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
            <p className="text-[14.5px] text-zgray font-medium leading-relaxed">
              You built it. Now forget you built it. You are a 22-year-old in Andheri who just heard about Zoing. Run the feature 3 times and submit proof.
            </p>
          </div>

          {/* URL Input Form */}
          <div className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
            <label className="block text-[11px] font-bold text-zgray uppercase tracking-wider mb-2">
              PASTE LIVE URL FIRST
            </label>
            <div className="relative flex items-center">
              <Globe className="absolute left-3 w-5 h-5 text-zgray shrink-0" />
              <input
                type="text"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="e.g. zoing-delivery.vercel.app"
                className="w-full pl-10 pr-4 py-3 bg-[#FAF9FF] border border-zborder rounded-[12px] text-[15px] text-zdark font-medium placeholder-zmuted focus:outline-none focus:border-zpurple focus:bg-white transition-all shadow-inner"
              />
            </div>
          </div>

          {/* Double Column Upload and Preview Grid */}
          <div className="mx-4 mt-3 grid grid-cols-5 gap-3 select-none">
            {/* Upload Zone */}
            <div className="col-span-3 border-dashed border-2 border-[#D8D0FF] bg-[#F8F7FF] rounded-[16px] p-4 text-center flex flex-col items-center justify-center shadow-sm select-none">
              <Paperclip className="w-6 h-6 text-zpurple shrink-0" />
              <span className="text-[12px] text-zpurple font-bold mt-2">
                Live Screenshot
              </span>
              <button
                disabled={!liveUrl.trim()}
                onClick={handleUploadClick}
                className="bg-[#F0EEFF] text-zpurple border border-[#D8D0FF] hover:bg-[#E8E5FF] rounded-[8px] px-3 py-2 font-bold text-[12px] mt-3 transition-all active:scale-95 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
              >
                📎 Select File
              </button>
              <span className="text-[9px] text-zmuted font-semibold mt-2.5">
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

            {/* Mock Chat / Tracker Simulator visual */}
            <div className="col-span-2 border border-zborder rounded-[16px] p-2 bg-white flex flex-col shadow-sm select-none overflow-hidden min-h-[140px] justify-between">
              {featureChoice === "chatbot" ? (
                <>
                  <div className="flex items-center gap-1 border-b border-zborder pb-1.5 mb-1.5 shrink-0">
                    <MessageSquare className="w-3.5 h-3.5 text-zpurple" />
                    <span className="text-[9px] font-bold text-zpurple uppercase tracking-wider font-mono">
                      ZoingBot
                    </span>
                  </div>
                  <div className="flex-1 text-[8px] font-medium text-zgray space-y-1 overflow-y-auto leading-relaxed pr-1 select-none">
                    <div className="bg-[#FAF9FF] p-1.5 rounded-r border border-[#E8E5FF]">
                      Hi! How fast is delivery in Powai?
                    </div>
                    <div className="bg-zred-light text-zred p-1.5 rounded-l border border-zred-light text-right">
                      We deliver in under 8 minutes! ⚡
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-1 border-b border-zborder pb-1.5 mb-1.5 shrink-0">
                    <Shield className="w-3.5 h-3.5 text-zgreen" />
                    <span className="text-[9px] font-bold text-zgreen uppercase tracking-wider font-mono">
                      Live Tracker
                    </span>
                  </div>
                  <div className="flex-1 text-[8px] font-mono text-zgray space-y-1.5 select-none overflow-y-auto">
                    <div className="flex items-center gap-1.5 text-zgreen font-bold">
                      <span className="w-1.5 h-1.5 bg-zgreen rounded-full" />
                      <span>Order Picked Up &mdash; 2m ago</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-zpurple font-bold">
                      <span className="w-1.5 h-1.5 bg-zpurple rounded-full animate-ping" />
                      <span>Rider on Way &mdash; 5m left</span>
                    </div>
                  </div>
                </>
              )}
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
            Verifying feature layouts, response elements, and live DOM rendering...
          </p>

          <div className="mt-5 bg-zpurple text-white text-[12px] font-bold rounded-full px-4 py-2 flex gap-1.5 items-center shadow-sm">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Parsing test messages...</span>
          </div>

          {previewUrl && (
            <div className="mt-5 w-full max-w-[180px] border border-zborder rounded-[10px] overflow-hidden">
              <img
                src={previewUrl}
                alt="Selected live screenshot preview"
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
                  Integration Approved!
                </span>
                <span className="text-[13px] text-zgray font-medium mt-1.5 leading-tight">
                  Feature is fully interactive and rendering brand values correctly.
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +50 RP
              </span>
              <span className="text-[10px] text-zmuted mt-1 uppercase tracking-wider font-bold">
                Challenge 5.3 Complete
              </span>
            </div>
          </div>

          {/* RP Update Badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="FEATURE VERIFIED" />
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
                Nidhi Check-in &mdash; Feature audit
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
              Feature Validation Failed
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
            The AI review detected structural configuration errors. Rohan just messaged you:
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
                &ldquo;Hey, it looks like your chatbot API key is missing or the order tracker coord array didn&apos;t load. Check your live page configuration and re-upload.&rdquo;
              </p>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-4 flex items-center justify-between border-t border-[#FFD0C8] pt-3">
            <span className="text-[12px] text-zgray font-semibold leading-none">
              Resubmit the screenshot.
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
            Interact. Engage. Verify.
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
                label="Continue to Check-in Call"
                onClick={handleContinue}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
