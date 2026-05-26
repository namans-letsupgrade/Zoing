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

export default function Level4BriefPage() {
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

  const handleStartDeployment = () => {
    screenTransition(() => {
      router.push("/level/4/challenge-4-1");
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
      <MissionProgress label="LEVEL BRIEF" current={4} total={7} />

      {/* Level Label */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 pt-4 flex gap-2 items-center select-none"
      >
        <MapPin className="w-4 h-4 text-zred" />
        <span className="font-body font-bold text-[14px] text-zred leading-none">
          LEVEL 4
        </span>
        <span className="font-body text-[14px] text-zgray font-medium leading-none">
          &mdash; Thursday 9:00 AM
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
          Channels &mdash; Zomato Marketing & PM
        </span>
        <span className="font-body text-[13px] text-zmuted ml-auto shrink-0 font-medium">
          9:00 AM
        </span>
      </motion.div>

      {/* Slack Messages container */}
      <div ref={slackContainerRef} className="px-4 mt-3 space-y-3 select-none">
        {/* Sanjeev message */}
        <SlackMessage
          character="sanjeev"
          time="8:45 AM"
          reactions={["💯 On it!", "👀"]}
        >
          <span className="slack-line block text-zdark font-semibold">
            I want to share the Zoing page with my network today. Send me the link.
          </span>
        </SlackMessage>

        {/* Nidhi message */}
        <SlackMessage
          character="nidhi"
          time="9:00 AM"
          reactions={["🚀 Let's ship!", "💪"]}
        >
          <span className="slack-line block text-zdark">
            Hey {playerName || "Agent"} &mdash; Sanjeev wants a URL. Right now your product lives only on your laptop. Let&apos;s ship it to the world.
          </span>
        </SlackMessage>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-4">
        <ObjectiveCard title="LEVEL 4 OBJECTIVE" variant="purple">
          Deploy the landing page live to the web using GitHub and Vercel.
        </ObjectiveCard>
      </div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Start Deployment"
          onClick={handleStartDeployment}
        />
      </div>
    </div>
  );
}
