"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, MessageSquare, Monitor, Zap, CheckCircle, XCircle, Paperclip, Bot, RefreshCw, Shield } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

type ReviewStateType = "idle" | "analyzing" | "approved" | "rejected";

export default function Challenge12Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);
  const deductRP = useGame((state) => state.deductRP);

  const [showUpload, setShowUpload] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [reviewState, setReviewState] = useState<ReviewStateType>("idle");
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setPreviewUrl(URL.createObjectURL(file));

    // Convert file to base64 to send to API
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const base64data = reader.result as string;
      await runAIReview(file, base64data);
    };
  };

  const runAIReview = async (file: File, base64: string) => {
    setReviewState("analyzing");
    
    // Simulate AI thinking time
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Deterministic test check: fail if filename contains 'fail'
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
        const toVal = currentRP + 50;
        addRP(50, "Screenshot approved");
        setLastRPUpdate({ from: fromVal, to: toVal });
        setReviewState("approved");
      } else {
        const fromVal = currentRP;
        const toVal = Math.max(0, currentRP - 30);
        deductRP(30, "Screenshot rejected");
        setLastRPUpdate({ from: fromVal, to: toVal });
        setReviewState("rejected");
      }
    } catch {
      // Fallback in case of network issues
      const fromVal = currentRP;
      const toVal = Math.max(0, currentRP - 30);
      deductRP(30, "Screenshot rejected");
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
      router.push("/level/1/manager-call");
    });
  };

  const handleDevSkip = () => {
    const fromVal = currentRP;
    const toVal = currentRP + 50;
    addRP(50, "DEV: Screenshot auto-approved");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setReviewState("approved");
  };

  const slideUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="CHALLENGE 1.2" current={1} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 1.2
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Prove It Works ✅
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Ms. Nidhi needs to see something before your 10 AM standup. Not a big product &mdash; just proof the tool is alive and you know how to use it.
        </ObjectiveCard>
      </div>

      {reviewState === "idle" && (
        <>
          {/* 4 Instruction Rows */}
          <div className="bg-white border border-zborder rounded-[14px] p-4 mx-4 mt-3 divide-y divide-zborder shadow-sm select-none">
            <div className="flex gap-3 items-start py-3.5 first:pt-0">
              <div className="text-zblue shrink-0 mt-0.5">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="text-[15px] text-zdark font-medium leading-relaxed">
                Open the tool.
              </span>
            </div>
            <div className="flex gap-3 items-start py-3.5">
              <div className="text-[#2EB67D] shrink-0 mt-0.5">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="text-[15px] text-zdark font-medium leading-relaxed">
                Type &mdash; <span className="font-semibold text-zpurple">&ldquo;Build a button that says ZOING.&rdquo;</span>
              </span>
            </div>
            <div className="flex gap-3 items-start py-3.5">
              <div className="text-zblue shrink-0 mt-0.5">
                <Monitor className="w-5 h-5" />
              </div>
              <span className="text-[15px] text-zdark font-medium leading-relaxed">
                Something should appear.
              </span>
            </div>
            <div className="flex gap-3 items-start py-3.5 last:pb-0">
              <div className="text-zpurple shrink-0 mt-0.5">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-[15px] text-zdark font-medium leading-relaxed">
                That moment &mdash; when code appears from a sentence you typed &mdash; is the moment everything changes.
              </span>
            </div>
          </div>

          {/* Confirmation Card */}
          {!showUpload && (
            <motion.div
              {...slideUp(0.1)}
              className="mx-4 mt-4 bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between shadow-sm select-none"
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
                <span className="font-body font-bold text-[15px] text-zdark leading-snug">
                  Something appeared on screen?
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display font-bold text-[18px] text-zgreen leading-none">
                  +50 RP
                </span>
                <button
                  onClick={() => setShowUpload(true)}
                  className="bg-zgreen text-white rounded-full px-4 py-2.5 text-[13px] font-bold hover:bg-[#156430] transition-all active:scale-95 focus:outline-none"
                >
                  Yes! It worked
                </button>
              </div>
            </motion.div>
          )}

          {/* Upload Section */}
          <AnimatePresence>
            {showUpload && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="mt-5 space-y-3"
              >
                <div className="flex flex-col items-center justify-center select-none">
                  <h3 className="text-zpurple font-bold text-[16px] leading-none">
                    Upload a screenshot
                  </h3>
                  <p className="text-[13px] text-zgray font-medium mt-1">
                    Show us the button you generated.
                  </p>
                </div>

                {/* Upload dashed zone */}
                <div className="mx-4 border-dashed border-2 border-[#D8D0FF] bg-[#F8F7FF] rounded-[16px] p-6 text-center flex flex-col items-center justify-center shadow-sm select-none">
                  <Paperclip className="w-7 h-7 text-zpurple shrink-0" />
                  
                  <button
                    onClick={handleUploadClick}
                    className="bg-[#F0EEFF] text-zpurple border border-[#D8D0FF] hover:bg-[#E8E5FF] rounded-[10px] px-6 py-3 font-bold text-[14px] mt-3 transition-all active:scale-95 focus:outline-none"
                  >
                    📎 Upload Screenshot
                  </button>
                  
                  <span className="text-[12px] text-zmuted font-semibold mt-2.5">
                    JPG, PNG or WebP. Max 5MB.
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileChange}
                  />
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
            AI Review
          </h3>
          <p className="text-[13px] text-zgray font-medium mt-2 leading-none">
            Reviewing your screenshot...
          </p>

          {/* Analyzing Spinner pill */}
          <div className="mt-5 bg-zpurple text-white text-[12px] font-bold rounded-full px-4 py-2 flex gap-1.5 items-center shadow-sm">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Analyzing...</span>
          </div>

          {previewUrl && (
            <div className="mt-5 w-full max-w-[200px] border border-zborder rounded-[10px] overflow-hidden">
              <img
                src={previewUrl}
                alt="Selected preview"
                className="max-h-[140px] w-full object-cover"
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
                  Screenshot approved!
                </span>
                <span className="text-[13px] text-zgray font-medium mt-1.5 leading-none">
                  Nice work! The tool is alive.
                </span>
              </div>
            </div>
            <div className="font-display font-black text-[22px] text-zgreen leading-none shrink-0">
              +50 RP
            </div>
          </div>

          {/* RP Update animation card */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="PROOF VALIDATED" />
          )}

          {previewUrl && (
            <div className="w-[120px] h-[120px] mx-auto rounded-[12px] overflow-hidden border border-zborder mt-2 shadow-sm relative group">
              <img
                src={previewUrl}
                alt="Uploaded proof"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-zgreen/10 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-white drop-shadow-md" />
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* REJECTED RESULT STATE */}
      {reviewState === "rejected" && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 select-none"
        >
          {/* Failed card */}
          <div className="bg-[#FFF8F5] border border-[#FFD0C8] rounded-[14px] p-5 flex items-center justify-between mx-4 mt-6 shadow-sm">
            <div className="flex gap-3 items-center">
              <XCircle className="w-10 h-10 text-zred shrink-0 fill-[#FFF0EE]" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[16px] text-zred leading-none">
                  Hmm, that doesn&apos;t look right.
                </span>
                <span className="text-[13.5px] text-zgray font-medium mt-1.5 leading-none">
                  Try again with a clearer screenshot.
                </span>
              </div>
            </div>
            <div className="font-display font-black text-[22px] text-zred leading-none shrink-0">
              -30 RP
            </div>
          </div>

          {/* RP Update Card */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="VALIDATION FAILURE" />
          )}

          {previewUrl && (
            <div className="w-[120px] h-[120px] mx-auto rounded-[12px] overflow-hidden border border-zborder mt-2 shadow-sm relative group">
              <img
                src={previewUrl}
                alt="Failed proof"
                className="w-full h-full object-cover filter grayscale"
              />
              <div className="absolute inset-0 bg-zred/10 flex items-center justify-center">
                <XCircle className="w-8 h-8 text-white drop-shadow-md" />
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* DEV MODE BYPASS — only visible in development */}
      {reviewState === "idle" && process.env.NODE_ENV === "development" && (
        <div className="mx-4 mt-4 border border-dashed border-yellow-400 bg-yellow-50 rounded-[12px] px-4 py-3 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-mono text-[11px] font-bold text-yellow-700 uppercase tracking-wider">
              🛠 DEV MODE
            </span>
            <span className="font-body text-[12px] text-yellow-600 mt-0.5">
              Skip screenshot upload
            </span>
          </div>
          <button
            onClick={handleDevSkip}
            className="bg-yellow-400 text-yellow-900 rounded-[8px] px-4 py-2 text-[12px] font-bold hover:bg-yellow-500 transition-all active:scale-95 focus:outline-none"
          >
            Auto-approve →
          </button>
        </div>
      )}

      {/* RP display bar */}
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
            Keep building. Make her proud.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BUTTON */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <AnimatePresence mode="wait">
          {reviewState === "approved" ? (
            <motion.div
              key="continue-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CTAButton
                label="Continue to Manager Call"
                onClick={handleContinue}
              />
            </motion.div>
          ) : reviewState === "rejected" ? (
            <motion.div
              key="retry-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CTAButton
                label="Try uploading again"
                onClick={handleRetryUpload}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
