"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import SlackMessage from "@/components/SlackMessage";
import ObjectiveCard from "@/components/ObjectiveCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition, slackReveal } from "@/lib/animations";

export default function Level3BriefPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);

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
      router.push("/level/3/challenge-3-1");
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
      <MissionProgress label="LEVEL BRIEF" current={3} total={7} />

      {/* Level Label */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 pt-4 flex gap-2 items-center select-none"
      >
        <MapPin className="w-4 h-4 text-zred" />
        <span className="font-body font-bold text-[14px] text-zred leading-none">
          LEVEL 3
        </span>
        <span className="font-body text-[14px] text-zgray font-medium leading-none">
          &mdash; Wednesday 10:00 AM
        </span>
      </motion.div>

      {/* Slack Header Row */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 mt-3 flex items-center gap-2 select-none"
      >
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
          10:00 AM
        </span>
      </motion.div>

      {/* Slack Message content */}
      <div ref={slackContainerRef} className="px-4 mt-3 select-none">
        <SlackMessage
          character="nidhi"
          time="10:00 AM"
          reactions={["🎯 Focus", "💪 Will do!", "😊"]}
        >
          <span className="slack-line block text-zdark font-semibold">
            Okay {playerName || "Agent"} &mdash; the page is looking good but Sanjeev asked the most important question this morning &mdash; &ldquo;How many people want this?&rdquo;
          </span>
          <span className="slack-line block mt-2 text-zdark">
            We have zero data. Zero. Fix that today.
          </span>
        </SlackMessage>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-4">
        <ObjectiveCard title="LEVEL 3 OBJECTIVE" variant="purple">
          Build a waitlist database and connect it to your landing page to track signups.
        </ObjectiveCard>
      </div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Unlock Database"
          onClick={handleStartSetup}
        />
      </div>
    </div>
  );
}
