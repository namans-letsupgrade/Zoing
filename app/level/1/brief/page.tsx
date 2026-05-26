"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Lightbulb, Shield } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import SlackMessage from "@/components/SlackMessage";
import ObjectiveCard from "@/components/ObjectiveCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition, slackReveal } from "@/lib/animations";

export default function Level1BriefPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);
  const currentRP = useGame((state) => state.currentRP);

  const [mounted, setMounted] = useState(false);
  const slackContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && slackContainerRef.current) {
      slackReveal(slackContainerRef.current);
    }
  }, [mounted]);

  const handleStartSetup = () => {
    screenTransition(() => {
      router.push("/level/1/challenge-1-1");
    });
  };

  const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.4 },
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
      <MissionProgress label="LEVEL BRIEF" current={1} total={7} />

      {/* Level Label */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 pt-4 flex gap-2 items-center"
      >
        <MapPin className="w-4 h-4 text-zred" />
        <span className="font-body font-bold text-[14px] text-zred leading-none">
          LEVEL 1
        </span>
        <span className="font-body text-[14px] text-zgray font-medium leading-none">
          &mdash; Tuesday 9:00 AM
        </span>
      </motion.div>

      {/* Slack Header Row */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 mt-3 flex items-center gap-2"
      >
        {/* Slack Logo grid */}
        <div className="grid grid-cols-2 gap-0.5 w-[16px] h-[16px] shrink-0">
          <div className="w-[7px] h-[7px] bg-[#36C5F0] rounded-[1.5px]" />
          <div className="w-[7px] h-[7px] bg-[#2EB67D] rounded-[1.5px]" />
          <div className="w-[7px] h-[7px] bg-[#E01E5A] rounded-[1.5px]" />
          <div className="w-[7px] h-[7px] bg-[#ECB22E] rounded-[1.5px]" />
        </div>
        <span className="font-body font-semibold text-[14px] text-zpurple">
          New Message from Ms. Nidhi Sharma
        </span>
        <span className="font-body text-[13px] text-zmuted ml-auto shrink-0 font-medium">
          9:00 AM
        </span>
      </motion.div>

      {/* Slack Message content */}
      <div ref={slackContainerRef} className="px-4 mt-3 select-none">
        <SlackMessage
          character="nidhi"
          time="9:00 AM"
          reactions={["🔥 Let's go!", "💪 Will do!"]}
        >
          <span className="slack-line block text-zdark font-semibold">
            Hey {playerName || "Agent"}! 👋
          </span>
          <span className="slack-line block mt-3 text-zdark">
            Before you build anything &mdash; you need the right weapon.
          </span>
          <span className="slack-line block text-zdark">
            Our devs use Cursor.
          </span>
          <span className="slack-line block text-zdark">
            Some use Bolt.
          </span>
          <span className="slack-line block mt-3 text-zdark font-semibold">
            Pick one and get it running.
          </span>
          <span className="slack-line block text-zdark">
            First check-in in 30 minutes. ⏱
          </span>
        </SlackMessage>
      </div>

      {/* Objective Card */}
      <motion.div {...slideUp(0.2)} className="px-4 mt-4">
        <ObjectiveCard title="OBJECTIVE" variant="purple">
          Set up your AI-powered coding environment. Pick your weapon. Get ready.
        </ObjectiveCard>
      </motion.div>

      {/* Tip Card */}
      <motion.div
        {...slideUp(0.3)}
        className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 flex justify-between items-center shadow-sm select-none"
      >
        <div className="flex gap-2 items-start">
          <div className="bg-[#EEF3FF] text-zblue rounded p-1 shrink-0">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div className="flex-col">
            <span className="block text-zblue font-bold text-[11px] uppercase tracking-wider leading-none">
              TIP
            </span>
            <span className="block text-[13px] text-zgray font-medium leading-relaxed mt-1">
              Cursor = AI-first IDE &mdash; Bolt = AI app builder
            </span>
          </div>
        </div>

        {/* Cursor & Bolt logos */}
        <div className="flex gap-1.5 shrink-0">
          <div className="w-8 h-8 bg-[#1A1A1A] rounded-[8px] flex items-center justify-center text-white text-[12px] font-mono font-extrabold shadow-sm">
            C
          </div>
          <div className="w-8 h-8 bg-[#1A1A1A] rounded-[8px] flex items-center justify-center text-[#FFD700] text-[12px] font-mono font-extrabold shadow-sm">
            ⚡
          </div>
        </div>
      </motion.div>

      {/* RP Bar */}
      <motion.div
        {...slideUp(0.4)}
        className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] px-4 py-3 flex justify-between items-center shadow-sm select-none"
      >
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
      </motion.div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Open tools & start setup"
          onClick={handleStartSetup}
        />
      </div>
    </div>
  );
}
