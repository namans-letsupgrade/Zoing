"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Shield } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Challenge51Page() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const setFeature = useGame((state) => state.setFeature);

  const [selectedFeature, setSelectedFeature] = useState<"chatbot" | "tracker" | null>(null);

  const handleSelectFeature = (feat: "chatbot" | "tracker") => {
    setSelectedFeature(feat);
  };

  const handleConfirm = () => {
    if (!selectedFeature) return;
    setFeature(selectedFeature);
    screenTransition(() => {
      router.push("/level/5/challenge-5-2");
    });
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="CHALLENGE 5.1" current={5} total={7} />

      {/* Challenge Header */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Challenge 5.1
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Pick Your Feature 🛠️
        </h1>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-3">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Select which interactive product feature you want to build on the live landing page.
        </ObjectiveCard>
      </div>

      {/* Choice Header */}
      <h2 className="text-center font-body text-[15px] font-bold text-zdark mt-5 select-none">
        Select a feature to build:
      </h2>

      {/* Two Feature Cards */}
      <div className="px-4 mt-3 flex gap-3 select-none">
        {/* CHATBOT CARD */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleSelectFeature("chatbot")}
          className={`flex-1 bg-[#111111] rounded-[16px] p-5 flex flex-col items-start cursor-pointer relative overflow-hidden border-2 transition-all shadow-md ${
            selectedFeature === "chatbot" ? "border-zred" : "border-transparent"
          }`}
        >
          {selectedFeature === "chatbot" && (
            <div className="absolute top-3 right-3 text-zgreen z-10">
              <CheckCircle2 className="w-5.5 h-5.5 text-zgreen fill-white" />
            </div>
          )}

          <div className="w-10 h-10 bg-white/10 rounded-[8px] flex items-center justify-center text-[#FFD700] text-[20px] font-mono shadow-sm">
            🤖
          </div>

          <span className="font-display font-black text-[22px] text-white mt-4 leading-none tracking-tight">
            AI CHATBOT
          </span>
          <span className="text-[12px] text-[#888888] mt-2 leading-relaxed font-semibold">
            Answers users&apos; questions about ZOING in real-time.
          </span>
        </motion.div>

        {/* ORDER TRACKER CARD */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleSelectFeature("tracker")}
          className={`flex-1 bg-[#111111] rounded-[16px] p-5 flex flex-col items-start cursor-pointer relative overflow-hidden border-2 transition-all shadow-md ${
            selectedFeature === "tracker" ? "border-zred" : "border-transparent"
          }`}
        >
          {selectedFeature === "tracker" && (
            <div className="absolute top-3 right-3 text-zgreen z-10">
              <CheckCircle2 className="w-5.5 h-5.5 text-zgreen fill-white" />
            </div>
          )}

          <div className="w-10 h-10 bg-white/10 rounded-[8px] flex items-center justify-center text-[#FFD700] text-[20px] font-mono shadow-sm">
            📦
          </div>

          <span className="font-display font-black text-[22px] text-white mt-4 leading-none tracking-tight">
            TRACKER
          </span>
          <span className="text-[12px] text-[#888888] mt-2 leading-relaxed font-semibold">
            Lets users track a mock delivery with active timers.
          </span>
        </motion.div>
      </div>

      {/* RP display bar */}
      <div className="mx-4 mt-5 bg-white border border-zborder rounded-[14px] px-4 py-3 flex justify-between items-center shadow-sm select-none">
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
          Add features. Boost engagement.
        </span>
      </div>

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          disabled={!selectedFeature}
          label="Confirm Feature Choice"
          onClick={handleConfirm}
        />
      </div>
    </div>
  );
}
