"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Shield, Globe, RefreshCw, AlertTriangle, ArrowRight, ChevronRight } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge42Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);

  const [liveUrl, setLiveUrl] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const handleValidateUrl = async () => {
    if (!liveUrl.trim()) return;
    
    // Simple basic validation
    const trimmed = liveUrl.trim();
    if (!trimmed.includes(".") || trimmed.length < 5) {
      setErrorMsg("Please enter a valid URL (e.g. zoing.vercel.app)");
      return;
    }

    setIsValidating(true);
    setErrorMsg("");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    try {
      const response = await fetch("/api/validate-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });

      const data = await response.json();

      if (data.success) {
        const fromVal = currentRP;
        const toVal = Math.min(1000, currentRP + 50);
        addRP(50, "App deployed live");
        setLastRPUpdate({ from: fromVal, to: toVal });
        setIsConfirmed(true);
      } else {
        setErrorMsg("Deployment failed. Vercel logs returned error code.");
      }
    } catch {
      setErrorMsg("Network error verifying live URL. Please try again.");
    } finally {
      setIsValidating(false);
    }
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/4/manager-call");
    });
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="CHALLENGE 4.2" current={4} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 4.2
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Ship It (Vercel) 🚀
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Connect your GitHub repository to Vercel, trigger a production build, and submit the live URL.
        </ObjectiveCard>
      </div>

      {/* Story text */}
      <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
        <p className="text-[14.5px] text-zgray font-medium leading-relaxed">
          Log into Vercel. Connect your GitHub repository. Hit Deploy. Here&apos;s the moment nobody talks about &mdash; the quiet click that makes a local directory a public place.
        </p>
      </div>

      {!isConfirmed && (
        <>
          {/* URL Input Form */}
          <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
            <label className="block text-[11px] font-bold text-zgray uppercase tracking-wider mb-2">
              PASTE LIVE DEPLOYMENT URL
            </label>
            
            <div className="relative flex items-center">
              <Globe className="absolute left-3 w-5 h-5 text-zgray shrink-0" />
              <input
                type="text"
                disabled={isValidating}
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="e.g. zoing-delivery.vercel.app"
                className="w-full pl-10 pr-4 py-3 bg-[#FAF9FF] border border-zborder rounded-[12px] text-[15px] text-zdark font-medium placeholder-zmuted focus:outline-none focus:border-zpurple focus:bg-white transition-all shadow-inner"
              />
            </div>

            {errorMsg && (
              <div className="flex items-center gap-1.5 text-zred mt-2.5 pl-1">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span className="text-[12px] font-semibold">{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Validation loader */}
          <AnimatePresence>
            {isValidating && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 text-center flex flex-col items-center justify-center shadow-md select-none"
              >
                <RefreshCw className="w-6 h-6 text-zpurple animate-spin" />
                <span className="font-body font-bold text-[13px] text-zdark mt-2.5">
                  Verifying Live DNS Records...
                </span>
              </motion.div>
            )}
          </AnimatePresence>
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
                  App Deployed Live!
                </span>
                <span className="text-[12.5px] text-zgreen font-bold mt-1 bg-zgreen-bg px-2 py-0.5 rounded-full inline-block w-fit">
                  {liveUrl}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-display font-black text-[22px] text-zgreen leading-none">
                +50 RP
              </span>
              <span className="text-[11px] text-zgray mt-1 leading-none font-semibold">
                URL verified. Live!
              </span>
            </div>
          </div>

          {/* RP Update badge */}
          {lastRPUpdate && (
            <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="URL VALIDATED" />
          )}

          {/* WHATS NEXT CARD */}
          <div className="mx-4 bg-white border border-zborder rounded-[14px] p-4 flex items-center gap-3 shadow-sm cursor-pointer animate-fadeIn" onClick={handleContinue}>
            <div className="w-10 h-10 bg-[#EEF3FF] text-zblue rounded-full p-2.5 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5 text-zblue" />
            </div>
            <div className="flex flex-col">
              <span className="font-body font-bold text-[11px] text-zblue tracking-wider uppercase leading-none">
                WHAT&apos;S NEXT?
              </span>
              <span className="font-body font-semibold text-[15px] text-zdark mt-0.5">
                Nidhi Check-in &mdash; live link audit
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-zred ml-auto" />
          </div>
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
            Scale up. Push builds.
          </span>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        {isConfirmed ? (
          <CTAButton
            label="Continue to Check-in Call"
            onClick={handleContinue}
          />
        ) : (
          <CTAButton
            disabled={!liveUrl.trim() || isValidating}
            label={isValidating ? "Validating live DNS..." : "Validate Vercel URL"}
            icon={!isValidating && <ArrowRight className="w-4 h-4 text-white" />}
            onClick={handleValidateUrl}
          />
        )}
      </div>
    </div>
  );
}
