"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Play, User } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import ObjectiveCard from "@/components/ObjectiveCard";
import CTAButton from "@/components/CTAButton";
import { screenTransition } from "@/lib/animations";

export default function Level7BriefPage() {
  const router = useRouter();

  const handleStartChallenge = () => {
    screenTransition(() => {
      router.push("/level/7/challenge-7-1");
    });
  };

  const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.4 },
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="LEVEL BRIEF" current={7} total={7} />

      {/* Level Label */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 pt-4 flex gap-2 items-center select-none"
      >
        <MapPin className="w-4 h-4 text-zred" />
        <span className="font-body font-bold text-[14px] text-zred leading-none">
          LEVEL 7
        </span>
        <span className="font-body text-[14px] text-zgray font-medium leading-none">
          &mdash; Sunday 9:00 AM
        </span>
      </motion.div>

      {/* Mock Video Card representing Deepinder's instructions */}
      <div className="mx-4 mt-4 select-none">
        <span className="block text-[11px] font-bold text-zgray uppercase tracking-wider mb-2.5">
          VIDEO MESSAGE FROM CEO
        </span>

        {/* CEO VIDEO CONTAINER */}
        <div className="relative w-full aspect-video bg-[#1A1A1A] rounded-[16px] overflow-hidden border border-zborder shadow-lg flex flex-col justify-between p-4">
          {/* Top header badge */}
          <div className="flex justify-between items-center z-10">
            <div className="bg-black/50 text-white text-[9px] font-bold rounded-full px-2.5 py-0.5 flex gap-1 items-center font-mono">
              <span className="w-1.5 h-1.5 bg-zred rounded-full animate-ping" />
              <span>CEO_LAUNCH_MSG.MP4</span>
            </div>
            <span className="text-[10px] text-white/50 font-semibold font-mono">1:15</span>
          </div>

          {/* Centered play indicator */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 bg-zred text-white rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer">
              <Play className="w-6 h-6 fill-white ml-0.5" />
            </div>
          </div>

          {/* Bottom title info */}
          <div className="z-10 flex items-center gap-2 mt-auto">
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-white text-[12px] font-bold leading-none">Deepinder Goyal</span>
              <span className="text-white/60 text-[10px] leading-none mt-1">Founder & CEO, Zomato</span>
            </div>
          </div>
        </div>

        {/* Video Transcript Speech bubble */}
        <div className="mt-4 bg-[#F8F7FF] border border-[#E8E5FF] rounded-[16px] p-4 text-[14.5px] text-zdark leading-[1.8] font-medium shadow-sm">
          &ldquo;Today is the day we put Zoing in front of the world. We are launching. I want you to draft a launch announcement for LinkedIn. Tell people what you built, why 8-minute delivery is a game-changer, and share the live Vercel link. No marketing filters. Just pure builder passion.&rdquo;
        </div>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-4">
        <ObjectiveCard title="LEVEL 7 OBJECTIVE" variant="purple">
          Prepare the public launch announcement. Draft and write the launch details.
        </ObjectiveCard>
      </div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Draft Launch Post"
          onClick={handleStartChallenge}
        />
      </div>
    </div>
  );
}
