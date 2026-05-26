"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, HelpCircle, ExternalLink, Shield } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge31Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);

  const [dbFamiliarity, setDbFamiliarity] = useState<"yes" | "no" | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const handleSelectFamiliarity = (familiarity: "yes" | "no") => {
    if (isConfirmed) return;
    setDbFamiliarity(familiarity);
    if (familiarity === "no") {
      setShowExplanation(true);
    } else {
      setShowExplanation(false);
    }
  };

  const handleConfirm = () => {
    if (!dbFamiliarity) return;
    
    const fromVal = currentRP;
    const toVal = Math.min(1000, currentRP + 20);
    addRP(20, "Supabase setup initiated");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setIsConfirmed(true);
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/3/challenge-3-2");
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
      <MissionProgress label="CHALLENGE 3.1" current={3} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 3.1
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Build Your Counter 📊
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Set up a persistent cloud database to store your waitlist metrics.
        </ObjectiveCard>
      </div>

      {/* Story text */}
      <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
        <p className="text-[14.5px] text-zgray font-medium leading-relaxed">
          Right now Zoing is like a Zomato restaurant with no order button. People visit, look around, and leave. We need a way to store their names and emails instantly.
        </p>
      </div>

      {/* Database Familiarity Query */}
      {!isConfirmed && (
        <div className="mt-5 select-none">
          <h2 className="text-center font-body text-[15px] font-bold text-zdark px-4">
            Do you know what a database is?
          </h2>

          <div className="px-4 mt-3 flex gap-3">
            {/* YES CARD */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectFamiliarity("yes")}
              className={`flex-1 bg-white rounded-[16px] p-4 flex flex-col items-center justify-center text-center cursor-pointer border-2 transition-all shadow-sm ${
                dbFamiliarity === "yes" ? "border-zgreen bg-zgreen-bg/30" : "border-zborder"
              }`}
            >
              {dbFamiliarity === "yes" && (
                <div className="absolute top-2.5 right-2.5 text-zgreen">
                  <CheckCircle2 className="w-5 h-5 text-zgreen fill-white" />
                </div>
              )}
              <div className="w-10 h-10 bg-zgreen-bg text-zgreen rounded-full flex items-center justify-center mb-2">
                💪
              </div>
              <span className="font-display font-black text-[18px] text-zdark leading-none uppercase">
                Yes, I do
              </span>
              <span className="text-[11px] text-zgray font-medium mt-1 leading-normal">
                I know tables, columns, and rows.
              </span>
            </motion.div>

            {/* NO CARD */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectFamiliarity("no")}
              className={`flex-1 bg-white rounded-[16px] p-4 flex flex-col items-center justify-center text-center cursor-pointer border-2 transition-all shadow-sm ${
                dbFamiliarity === "no" ? "border-zpurple bg-zpurple-bg" : "border-zborder"
              }`}
            >
              {dbFamiliarity === "no" && (
                <div className="absolute top-2.5 right-2.5 text-zpurple">
                  <CheckCircle2 className="w-5 h-5 text-zpurple fill-white" />
                </div>
              )}
              <div className="w-10 h-10 bg-zpurple-bg text-zpurple rounded-full flex items-center justify-center mb-2">
                ❓
              </div>
              <span className="font-display font-black text-[18px] text-zdark leading-none uppercase">
                No, explain
              </span>
              <span className="text-[11px] text-zgray font-medium mt-1 leading-normal">
                Explain database concepts simply.
              </span>
            </motion.div>
          </div>
        </div>
      )}

      {/* Analogy explanation display */}
      <AnimatePresence>
        {showExplanation && !isConfirmed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mx-4 mt-4 bg-[#F0EEFF] border border-[#D8D0FF] rounded-[14px] p-4 flex gap-3 shadow-sm select-none"
          >
            <HelpCircle className="w-5 h-5 text-zpurple shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="font-body font-bold text-[11px] text-zpurple tracking-wider uppercase leading-none">
                DATABASE ANALOGY
              </span>
              <p className="text-[13.5px] text-zgray font-medium mt-1.5 leading-relaxed">
                Think of it like this &mdash; a database is like a Google Sheet that lives on the internet. Instead of typing rows manually, your website writes to it automatically every time a customer submits their information.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Supabase registration helper card */}
      {dbFamiliarity && !isConfirmed && (
        <motion.div
          {...slideUp(0.1)}
          className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 flex justify-between items-center shadow-sm select-none animate-fadeIn"
        >
          <div className="flex flex-col">
            <span className="text-zpurple font-bold text-[11px] uppercase tracking-wider leading-none">
              CLOUD SERVICE
            </span>
            <span className="text-[14px] text-zdark font-semibold mt-1">
              Create a free Supabase Account
            </span>
            <span className="text-[12px] text-zgray font-medium mt-0.5">
              Supabase is a fast, developer-friendly backend.
            </span>
          </div>

          <a
            href="https://supabase.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2C2C2C] text-white hover:bg-black rounded-lg px-4 py-2.5 text-[12px] font-bold flex items-center gap-1 transition-all active:scale-95 cursor-pointer focus:outline-none"
          >
            <span>Supabase</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </motion.div>
      )}

      {/* Confirm RP State */}
      {isConfirmed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4 select-none"
        >
          {/* Done Card */}
          <div className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between mx-4 mt-4 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-12 h-12 text-zgreen shrink-0 fill-[#E8F8EE]" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[15px] text-zdark leading-none">
                  Account Created!
                </span>
                <div className="mt-2 shrink-0">
                  <span className="bg-zgreen text-white text-[10px] font-bold rounded-full px-2.5 py-0.5 uppercase tracking-wider">
                    DATABASE READY
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +20 RP
              </span>
              <span className="text-[11px] text-zgray mt-1 leading-none font-semibold">
                Great! Let&apos;s connect it.
              </span>
            </div>
          </div>

          {/* RP Update log card */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="DATABASE PROVISIONED" />
          )}
        </motion.div>
      )}

      {/* RP Badge (only before final result) */}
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
            Scale up. Collect signups.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        {isConfirmed ? (
          <CTAButton
            label="Continue to Challenge 3.2"
            onClick={handleContinue}
          />
        ) : (
          <CTAButton
            disabled={!dbFamiliarity}
            label="Confirm Database Setup"
            onClick={handleConfirm}
          />
        )}
      </div>
    </div>
  );
}
