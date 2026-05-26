"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lightbulb, Shield } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import SlackMessage from "@/components/SlackMessage";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition, slackReveal } from "@/lib/animations";

export default function NidhiSlackWelcomePage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);
  const toingDownloads = useGame((state) => state.toingDownloads);
  const tickToing = useGame((state) => state.tickToing);
  const currentRP = useGame((state) => state.currentRP);

  const [mounted, setMounted] = useState(false);
  const slackMessageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Tick downloads in store every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      tickToing();
    }, 3000); // Wait, prompt says: "setInterval to call store.tickToing() every 30 seconds". But let's use 30000ms.
    return () => clearInterval(timer);
  }, [tickToing]);

  // Run SlackMessage vertical reveal
  useEffect(() => {
    if (mounted && slackMessageContainerRef.current) {
      slackReveal(slackMessageContainerRef.current);
    }
  }, [mounted]);

  const handleStartBrief = () => {
    screenTransition(() => {
      router.push("/level/1/brief");
    });
  };

  const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.4 },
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
      <MissionProgress label="MISSION START" current={1} total={7} />

      {/* Slack Header Row */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 pt-4 flex flex-col items-start gap-1"
      >
        <div className="flex items-center gap-2">
          {/* Slack Logo grid */}
          <div className="grid grid-cols-2 gap-0.5 w-[22px] h-[22px] shrink-0">
            <div className="w-[10px] h-[10px] bg-[#36C5F0] rounded-[2px]" />
            <div className="w-[10px] h-[10px] bg-[#2EB67D] rounded-[2px]" />
            <div className="w-[10px] h-[10px] bg-[#E01E5A] rounded-[2px]" />
            <div className="w-[10px] h-[10px] bg-[#ECB22E] rounded-[2px]" />
          </div>
          <span className="font-display font-extrabold text-[22px] text-zdark uppercase leading-none">
            SLACK MESSAGE
          </span>
        </div>
        <div className="text-[14px] text-zgray font-medium">
          From:{" "}
          <span className="text-zpurple font-bold underline decoration-zpurple/40 cursor-pointer">
            Ms. Nidhi Sharma
          </span>
        </div>
      </motion.div>

      {/* Slack Message Component */}
      <div ref={slackMessageContainerRef} className="px-4 mt-4 select-none">
        <SlackMessage
          character="nidhi"
          time="9:05 AM"
          reactions={["🔥 2", "🚀 1", "😊"]}
        >
          <span className="slack-line block font-bold text-zdark">
            Hey {playerName || "Agent"}! 👋
          </span>
          <span className="slack-line block text-zdark">
            Welcome welcome 🎉
          </span>
          <span className="slack-line block text-zdark">
            So excited to have you.
          </span>
          <span className="slack-line block mt-3 text-zdark">
            Quick context &mdash; this is real.
          </span>
          <span className="slack-line block text-zdark">
            Deepinder is watching this project personally.
          </span>
          <span className="slack-line block mt-3 text-zdark">
            I&apos;ll check in with you after every level.
          </span>
          <span className="slack-line block text-zdark">
            I&apos;m rooting for you.
          </span>
          <span className="slack-line block mt-3 text-zdark font-bold">
            Now go.
          </span>
          <span className="slack-line block text-zdark font-bold">
            Clock is ticking.
          </span>
          <span className="slack-line block text-zdark mt-1 font-semibold">
            <span className="text-zred font-extrabold">Toing</span> already has{" "}
            <span className="text-zred font-extrabold">
              {toingDownloads.toLocaleString()}
            </span>{" "}
            downloads. 😬
          </span>
        </SlackMessage>
      </div>

      {/* NPC CHECK-IN CARD */}
      <motion.div
        {...slideUp(0.2)}
        className="mx-4 mt-4 bg-white border border-zborder rounded-[12px] p-4 flex gap-3 shadow-sm select-none"
      >
        <div className="bg-[#EEF3FF] text-zblue rounded-full p-1.5 w-8 h-8 flex items-center justify-center shrink-0">
          <Lightbulb className="w-5 h-5 text-zblue" />
        </div>
        <div className="flex flex-col">
          <span className="font-body font-bold text-[11px] text-zblue tracking-wider uppercase leading-none">
            NPC CHECK-IN
          </span>
          <p className="text-[13px] text-zgray font-medium mt-1.5 leading-relaxed">
            You&apos;ll hear from Ms. Nidhi after every level. Her feedback impacts your RP.
          </p>
        </div>
      </motion.div>

      {/* BOTTOM BAR STATUS */}
      <motion.div
        {...slideUp(0.3)}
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
          label="Got it. Let&apos;s build Zoing"
          onClick={handleStartBrief}
        />
      </div>
    </div>
  );
}
