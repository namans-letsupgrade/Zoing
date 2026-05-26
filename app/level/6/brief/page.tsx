"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import SlackMessage from "@/components/SlackMessage";
import ObjectiveCard from "@/components/ObjectiveCard";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Level6BriefPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);

  const handleStartChallenge = () => {
    screenTransition(() => {
      router.push("/level/6/challenge-6-1");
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
      <MissionProgress label="LEVEL BRIEF" current={6} total={7} />

      {/* Level Label */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 pt-4 flex gap-2 items-center select-none"
      >
        <MapPin className="w-4 h-4 text-zred" />
        <span className="font-body font-bold text-[14px] text-zred leading-none">
          LEVEL 6
        </span>
        <span className="font-body text-[14px] text-zgray font-medium leading-none">
          &mdash; Saturday 9:00 AM
        </span>
      </motion.div>

      {/* Slack Header */}
      <div className="px-4 mt-2 select-none">
        <div className="flex items-center gap-2 mb-2 text-[12px] font-bold text-zpurple font-mono uppercase tracking-wider">
          <span>Slack &mdash; #zoing-growth</span>
          <span className="ml-auto text-[11px] text-zmuted">9:00 AM</span>
        </div>

        <SlackMessage character="nidhi" time="9:00 AM" reactions={["🔥 Let's fix it", "✍️"]}>
          <span className="slack-line block">
            Hey {playerName || "Agent"}! 👋
          </span>
          <span className="slack-line block mt-3">
            Deepinder looked at the landing page copy this morning. His exact words:
          </span>
          <span className="slack-line block font-bold text-zred mt-1">
            &ldquo;Looks like it was written by an AI that ate a thesaurus.&rdquo;
          </span>
          <span className="slack-line block mt-3">
            It is too robotic, too corporate. We need it sharp, human, and direct. Let&apos;s clean it up before the board review tomorrow.
          </span>
        </SlackMessage>
      </div>

      {/* Objective Card */}
      <div className="px-4 mt-4">
        <ObjectiveCard title="LEVEL 6 OBJECTIVE" variant="purple">
          Curb corporate cringe. Audit the landing page copy to make it punchy, direct, and human.
        </ObjectiveCard>
      </div>

      {/* Story text */}
      <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 shadow-sm select-none">
        <p className="text-[14.5px] text-zgray font-medium leading-relaxed">
          Great products speak simply. In Zomato, we don&apos;t say &ldquo;facilitate rapid culinary logistics&rdquo; &mdash; we say &ldquo;food delivered in 10 minutes.&rdquo; Let&apos;s find the cringe and strip it down.
        </p>
      </div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Start Copy Audit"
          onClick={handleStartChallenge}
        />
      </div>
    </div>
  );
}
