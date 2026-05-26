"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, Copy, Check, FileText } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge71Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);

  const [copied, setCopied] = useState(false);
  const [postContent, setPostContent] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  const launchPrompt = "Write a short, punchy LinkedIn post announcing Zoing: Zomato's 8-minute food delivery app. Mention building it in a week using Cursor/Bolt, connecting it to a live database, deploying on Vercel, and call out Toing. Keep it bold, personal, and end with the live URL.";

  const handleCopy = () => {
    navigator.clipboard.writeText(launchPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (!postContent.trim()) return;
    setIsSaved(true);
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/7/challenge-7-2");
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
      <MissionProgress label="CHALLENGE 7.1" current={7} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 7.1
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Draft the Launch 🚀
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Draft your LinkedIn launch announcement detailing the week-long product sprint.
        </ObjectiveCard>
      </div>

      {/* Story Card */}
      <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
        <p className="text-[14.5px] text-zgray font-medium leading-relaxed">
          Deepinder wants a developer-first launch post. Write about the tech stack, the 8-minute challenge, and standard waitlist signups.
        </p>
      </div>

      {!isSaved && (
        <>
          {/* Prompt card */}
          <motion.div
            {...slideUp(0.1)}
            className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] font-bold text-zgray uppercase tracking-wider">
                COPY AND RUN THE LAUNCH PROMPT
              </span>
              {copied && (
                <span className="text-[11px] font-bold text-zgreen bg-zgreen-bg px-2 py-0.5 rounded-full">
                  Copied! ✓
                </span>
              )}
            </div>

            <div className="relative bg-[#F9F9F9] border border-zborder rounded-[10px] p-3 text-[13.5px] font-mono text-zgray leading-relaxed pr-10 select-all">
              {launchPrompt}
              <button
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 text-zgray hover:text-zdark shrink-0 p-1 rounded hover:bg-zborder transition-colors cursor-pointer focus:outline-none"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-zgreen" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

          {/* Text Editor */}
          <motion.div {...slideUp(0.2)} className="mx-4 mt-3">
            <div className="bg-white border border-zborder rounded-[14px] p-4 shadow-sm flex flex-col">
              <label className="block text-[11px] font-bold text-zgray uppercase tracking-wider mb-2 select-none">
                LINKEDIN POST EDITOR
              </label>
              <textarea
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="Paste or type your draft post here..."
                className="min-h-[160px] w-full border border-zborder rounded-[12px] p-3 text-[14.5px] font-body text-zdark font-medium placeholder-zmuted focus:outline-none focus:border-zpurple focus:bg-white shadow-inner"
              />
            </div>
          </motion.div>
        </>
      )}

      {isSaved && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-4 mt-4 space-y-4 select-none animate-fadeIn"
        >
          {/* Post Draft Success Card */}
          <div className="bg-[#FAF9FF] border border-zpurple rounded-[14px] p-4 flex gap-3 shadow-sm">
            <div className="bg-[#EEF3FF] p-2.5 rounded-full text-zpurple shrink-0 h-10 w-10 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-body font-bold text-[14px] text-zpurple tracking-wide uppercase leading-none">
                POST DRAFTED AND SAVED
              </span>
              <p className="text-[13px] text-zgray mt-2 leading-relaxed font-semibold">
                Your LinkedIn post is ready to be published. Let&apos;s deploy the URL live and submit the tracking links.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* RP display bar */}
      {!isSaved && (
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
            0 RP awarded &bull; Pure preparation
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        {isSaved ? (
          <CTAButton
            label="Continue to Challenge 7.2"
            onClick={handleContinue}
          />
        ) : (
          <CTAButton
            disabled={!postContent.trim()}
            label="Save Draft Post"
            onClick={handleSave}
          />
        )}
      </div>
    </div>
  );
}
