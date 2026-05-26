"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Shield } from "lucide-react";
import dynamic from "next/dynamic";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import SlackMessage from "@/components/SlackMessage";
import CTAButton from "@/components/CTAButton";
import BottomNav from "@/components/BottomNav";
import ConfettiBurst from "@/components/three/ConfettiBurst";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

// Dynamic import for WarStatus to prevent SSR Canvas crashes
const WarStatus = dynamic(() => import("@/components/WarStatus"), { ssr: false });

export default function Level2CompletePage() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const toingDownloads = useGame((state) => state.toingDownloads);
  const zoingSignups = useGame((state) => state.zoingSignups);
  const setLevel = useGame((state) => state.setLevel);
  const tickToing = useGame((state) => state.tickToing);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Tick downloads in store every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      tickToing();
    }, 30000);
    return () => clearInterval(timer);
  }, [tickToing]);

  const handleNextLevel = () => {
    setLevel(3);
    screenTransition(() => {
      router.push("/level/3/brief");
    });
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-36">
      {/* Confetti Burst */}
      <ConfettiBurst trigger={mounted} colors={["#FF3008", "#FFD700", "#FFFFFF", "#1A7A3A"]} />

      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="LEVEL COMPLETE" current={2} total={7} />

      {/* Slack message row / post from Sanjeev */}
      <div className="px-4 mt-4 select-none">
        <div className="grid grid-cols-2 gap-0.5 w-[16px] h-[16px] shrink-0 mb-2.5 flex items-center">
          <div className="flex items-center gap-2">
            <div className="grid grid-cols-2 gap-0.5 w-[16px] h-[16px] shrink-0">
              <div className="w-[7px] h-[7px] bg-[#36C5F0] rounded-[1.5px]" />
              <div className="w-[7px] h-[7px] bg-[#2EB67D] rounded-[1.5px]" />
              <div className="w-[7px] h-[7px] bg-[#E01E5A] rounded-[1.5px]" />
              <div className="w-[7px] h-[7px] bg-[#ECB22E] rounded-[1.5px]" />
            </div>
            <span className="font-body font-semibold text-[14px] text-zpurple leading-none whitespace-nowrap">
              Design Feed &mdash; Sanjeev Malhotra
            </span>
          </div>
          <span className="font-body text-[13px] text-zmuted ml-auto shrink-0 font-medium">
            6:00 PM
          </span>
        </div>
        <SlackMessage
          character="sanjeev"
          time="6:00 PM"
          reactions={["🎯 Focus", "🔥 3", "👏"]}
        >
          <span className="slack-line block text-zdark font-semibold">
            Hey team, that landing page screenshot is looking incredibly sharp! Zomato-brand colors are spot on. 🎨
          </span>
          <span className="slack-line block mt-2 text-zdark">
            But the board just saw Swiggy&apos;s Toing metrics. They crossed <strong className="text-zred">40,000 downloads</strong> today.
          </span>
          <span className="slack-line block text-zdark">
            A pretty landing page is nice, but we need signups. Tomorrow, we focus on conversions. Be ready for Day 3. 📈
          </span>
        </SlackMessage>
      </div>

      {/* War Status comparison graph */}
      <div className="mt-4">
        {/* We use Math.max(40000, toingDownloads) to ensure the competitor metric reflects the Day 2 growth target */}
        <WarStatus toingCount={Math.max(40000, toingDownloads)} zoingCount={zoingSignups} />
      </div>

      {/* Level Recap Label */}
      <div className="px-4 mt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[12px] text-zgray uppercase leading-none">
          LEVEL 2 RECAP
        </span>
        <span className="font-body font-bold text-[14px] text-zpurple leading-none uppercase tracking-wide mt-1.5">
          Challenge 2.2
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-1 uppercase">
          Make It Feel Like Zomato &bull; Completed
        </h1>
      </div>

      {/* Level Complete success Card */}
      <div className="mx-4 mt-3 bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between shadow-sm select-none">
        <div className="flex gap-3 items-center">
          <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
          <div className="flex flex-col pr-2">
            <span className="font-body font-bold text-[13px] text-zgreen tracking-wider uppercase leading-none">
              LEVEL 2 COMPLETE
            </span>
            <p className="text-[13px] text-zgray font-medium mt-1.5 leading-normal">
              Great work! The landing page is styled in Zomato red, approved by design review, and headline hooks are locked in.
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
              2/7
            </span>
          </div>
          <div className="w-full">
            <div className="w-full bg-[#F5F5F5] h-2 rounded-full mt-2.5 overflow-hidden">
              <div className="bg-zred h-full rounded-full" style={{ width: `${(2 / 7) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-[64px] left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Unlock Level 3 Briefing"
          onClick={handleNextLevel}
        />
      </div>

      {/* Bottom Nav */}
      <BottomNav active="levels" />
    </div>
  );
}
