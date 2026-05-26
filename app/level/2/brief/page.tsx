"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Code2, CheckCircle2, FileText, Clock } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import SlackMessage from "@/components/SlackMessage";
import ObjectiveCard from "@/components/ObjectiveCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition, slackReveal } from "@/lib/animations";

export default function Level2BriefPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);

  const [mounted, setMounted] = useState(false);
  const [remainingTime, setRemainingTime] = useState("9h 59m remaining");
  const slackContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    
    // Live countdown to EOD
    const updateCountdown = () => {
      const now = new Date();
      const eod = new Date();
      eod.setHours(23, 59, 59, 999);
      const diff = eod.getTime() - now.getTime();
      if (diff <= 0) {
        setRemainingTime("9h 59m remaining");
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setRemainingTime(`${hours}h ${mins}m remaining`);
      }
    };
    
    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (mounted && slackContainerRef.current) {
      slackReveal(slackContainerRef.current);
    }
  }, [mounted]);

  const handleStartBuilding = () => {
    screenTransition(() => {
      router.push("/level/2/challenge-2-1");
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
      <MissionProgress label="LEVEL BRIEF" current={2} total={7} />

      {/* Level Label */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 pt-4 flex gap-2 items-center select-none"
      >
        <MapPin className="w-4 h-4 text-zred" />
        <span className="font-body font-bold text-[14px] text-zred leading-none">
          LEVEL 2
        </span>
        <span className="font-body text-[14px] text-zgray font-medium leading-none">
          &mdash; Tuesday 2:00 PM
        </span>
      </motion.div>

      {/* Slack Header Row */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 mt-3 flex items-center gap-2 select-none"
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
          2:00 PM
        </span>
      </motion.div>

      {/* Slack Message content */}
      <div ref={slackContainerRef} className="px-4 mt-3 select-none">
        <SlackMessage
          character="nidhi"
          time="2:00 PM"
          reactions={["React 🔥 2", "🚀 1", "😊"]}
        >
          <span className="slack-line block text-zdark font-semibold">
            Okay {playerName || "Agent"} &mdash; Deepinder wants to see a real landing page by EOD.
          </span>
          <span className="slack-line block mt-2 text-zdark">
            Something that actually looks like we could put it live.
          </span>
          <span className="slack-line block text-zdark">
            You&apos;ve got the tool. Now build the thing.
          </span>
        </SlackMessage>
      </div>

      {/* Objective Card */}
      <motion.div {...slideUp(0.2)} className="px-4 mt-4">
        <ObjectiveCard title="LEVEL 2 OBJECTIVE" variant="purple">
          Build a real landing page for ZOING. It should be something we could launch.
        </ObjectiveCard>
      </motion.div>

      {/* What Deepinder Expects */}
      <motion.div
        {...slideUp(0.3)}
        className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none"
      >
        <div className="flex gap-2 items-center">
          <div className="bg-zblue-bg text-zblue rounded p-1.5 shrink-0 flex items-center justify-center">
            <Code2 className="w-5 h-5" />
          </div>
          <span className="text-zblue font-bold text-[11px] uppercase tracking-wider leading-none">
            WHAT DEEPINDER EXPECTS
          </span>
        </div>

        {/* 5 Bullet Rows */}
        <div className="mt-3 divide-y divide-zborder">
          {[
            "Looks premium and trustworthy",
            "Explain the 8-minute delivery promise",
            "Mobile responsive layouts",
            "Clear Call-to-Actions (CTAs)",
            "Ready to deploy to production",
          ].map((item, idx) => (
            <div key={idx} className="flex gap-3 items-center py-2.5 first:pt-0 last:pb-0">
              <CheckCircle2 className="w-[16px] h-[16px] text-zgray shrink-0" />
              <span className="text-[13px] text-zgray font-medium leading-normal">
                {item}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Deliverable Card */}
      <motion.div
        {...slideUp(0.4)}
        className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 flex gap-3 items-start shadow-sm select-none"
      >
        <div className="bg-[#E8F8EE] text-zgreen rounded p-2.5 shrink-0 flex items-center justify-center">
          <FileText className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-zgreen font-bold text-[11px] uppercase tracking-wider leading-none">
            DELIVERABLE
          </span>
          <span className="text-[13px] text-zgray font-medium leading-relaxed mt-1.5">
            1x Complete Landing Page (Desktop + Mobile responsive link)
          </span>
        </div>
      </motion.div>

      {/* Deadline Card */}
      <motion.div
        {...slideUp(0.5)}
        className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] p-4 flex gap-3 items-start shadow-sm select-none"
      >
        <div className="bg-[#FFFBEE] text-zyellow rounded p-2.5 shrink-0 flex items-center justify-center">
          <Clock className="w-5 h-5" />
        </div>
        <div className="flex-1 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-zyellow font-bold text-[11px] uppercase tracking-wider leading-none">
              DEADLINE
            </span>
            <span className="text-[13px] text-zgray font-medium leading-relaxed mt-1.5">
              EOD &mdash; 11:59 PM
            </span>
          </div>

          {/* Countdown badge pill */}
          <div className="bg-zred-light text-zred px-2.5 py-1 rounded-full text-[11px] font-bold tracking-tight">
            {remainingTime}
          </div>
        </div>
      </motion.div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Start Building"
          onClick={handleStartBuilding}
        />
      </div>
    </div>
  );
}
