"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Shield } from "lucide-react";
import dynamic from "next/dynamic";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import SlackMessage from "@/components/SlackMessage";
import LinkedInNotification from "@/components/LinkedInNotification";
import CTAButton from "@/components/CTAButton";
import BottomNav from "@/components/BottomNav";
import ConfettiBurst from "@/components/three/ConfettiBurst";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

// Dynamic import for WarStatus to prevent SSR Canvas crashes
const WarStatus = dynamic(() => import("@/components/WarStatus"), { ssr: false });

export default function Level4CompletePage() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const zoingSignups = useGame((state) => state.zoingSignups);
  const setLevel = useGame((state) => state.setLevel);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNextLevel = () => {
    setLevel(5);
    screenTransition(() => {
      router.push("/level/5/brief");
    });
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-36">
      {/* Confetti Burst */}
      <ConfettiBurst trigger={mounted} colors={["#FF3008", "#FFD700", "#FFFFFF", "#1A7A3A"]} />

      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="LEVEL COMPLETE" current={4} total={7} />

      {/* Slack message from Sanjeev */}
      <div className="px-4 mt-4 select-none">
        <SlackMessage
          character="sanjeev"
          time="2:00 PM"
          reactions={["📈 Nice!", "🔥 2"]}
        >
          <span className="slack-line block text-zdark font-semibold">
            Got the URL. Sharing with 3 investors right now. Don&apos;t embarrass us.
          </span>
        </SlackMessage>
      </div>

      {/* LinkedIn notification from competitor Rohan Mehta */}
      <div className="mt-3">
        <LinkedInNotification
          character="Rohan Mehta (PM @ Toing)"
          role="PM @ Toing"
          content="Heard Zomato is building a Toing competitor 😂 Good luck. We're at 1.2 lakh downloads."
          time="2:30 PM"
        />
      </div>

      {/* War Status comparison graph */}
      <div className="mt-4">
        {/* Competitor is at 1.2 lakh (120,000) downloads */}
        <WarStatus toingCount={120000} zoingCount={zoingSignups} zoingLabel="SIGNUPS" />
      </div>

      {/* Level Recap Label */}
      <div className="px-4 mt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[12px] text-zgray uppercase leading-none">
          LEVEL 4 RECAP
        </span>
        <span className="font-body font-bold text-[14px] text-zpurple leading-none uppercase tracking-wide mt-1.5">
          Challenge 4.2
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-1 uppercase">
          Ship It &bull; Completed
        </h1>
      </div>

      {/* Level Complete success Card */}
      <div className="mx-4 mt-3 bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between shadow-sm select-none">
        <div className="flex gap-3 items-center">
          <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
          <div className="flex flex-col pr-2">
            <span className="font-body font-bold text-[13px] text-zgreen tracking-wider uppercase leading-none">
              LEVEL 4 COMPLETE
            </span>
            <p className="text-[13px] text-zgray font-medium mt-1.5 leading-normal">
              App pushed to GitHub repository, deployed live via Vercel integration, and data pipelines confirmed.
            </p>
          </div>
        </div>
        <span className="font-display font-black text-[22px] text-zgreen leading-none shrink-0 pr-1">
          +75 RP
        </span>
      </div>

      {/* RP Summary Cards */}
      <div className="mx-4 mt-3 flex gap-3 select-none">
        {/* Left Card: Total RP */}
        <div className="bg-white border border-zborder rounded-[14px] p-4 flex-1 shadow-sm flex flex-col items-start">
          <div className="relative w-6 h-6 flex items-center justify-center text-zgreen shrink-0">
            <Shield className="w-6 h-6 text-zgreen fill-zgreen/10" />
            <span className="absolute text-[8px] font-bold text-zgreen mt-[-1px]">&#9733;</span>
          </div>
          <span className="text-[11px] text-zgray font-bold tracking-wider uppercase mt-3 leading-none">
            TOTAL RP
          </span>
          <span className="font-display font-black text-[36px] text-zgreen leading-none mt-2">
            {currentRP}
          </span>
        </div>

        {/* Right Card: Mission Progress */}
        <div className="bg-white border border-zborder rounded-[14px] p-4 flex-1 shadow-sm flex flex-col items-start justify-between">
          <div>
            <span className="text-[11px] text-zgray font-bold tracking-wider uppercase leading-none">
              MISSION PROGRESS
            </span>
            <span className="block font-display font-black text-[24px] text-zdark leading-none mt-2.5">
              4/7
            </span>
          </div>
          <div className="w-full">
            <div className="w-full bg-[#F5F5F5] h-2 rounded-full mt-2.5 overflow-hidden">
              <div className="bg-zred h-full rounded-full" style={{ width: `${(4 / 7) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-[64px] left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Unlock Level 5 Briefing"
          onClick={handleNextLevel}
        />
      </div>

      {/* Bottom Nav */}
      <BottomNav active="levels" />
    </div>
  );
}
