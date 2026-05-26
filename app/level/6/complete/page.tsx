"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Shield, Mail } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import CTAButton from "@/components/CTAButton";
import BottomNav from "@/components/BottomNav";
import ConfettiBurst from "@/components/three/ConfettiBurst";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Level6CompletePage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);
  const currentRP = useGame((state) => state.currentRP);
  const setLevel = useGame((state) => state.setLevel);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNextLevel = () => {
    setLevel(7);
    screenTransition(() => {
      router.push("/level/7/brief");
    });
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-36">
      {/* Confetti Burst */}
      <ConfettiBurst trigger={mounted} colors={["#FF3008", "#FFD700", "#FFFFFF", "#1A7A3A"]} />

      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="LEVEL COMPLETE" current={6} total={7} />

      {/* Priya HR email notification */}
      <div className="px-4 mt-4 select-none">
        <div className="flex items-center gap-2 mb-2.5">
          <Mail className="w-4 h-4 text-zblue" />
          <span className="font-body font-semibold text-[14px] text-zblue leading-none">
            Outlook Inbox &mdash; HR Office
          </span>
        </div>

        {/* EMAIL CARD */}
        <div className="w-full bg-[#EEF3FF] border border-[#D0DDFF] rounded-[16px] p-4 flex flex-col shadow-sm">
          {/* Email Header fields */}
          <div className="border-b border-[#D0DDFF] pb-2.5 mb-3 flex flex-col gap-1 text-[12.5px] text-zgray font-medium">
            <div>
              <strong className="text-zdark font-semibold">From:</strong> Priya Kapoor &lt;priya.k@zomato.com&gt;
            </div>
            <div>
              <strong className="text-zdark font-semibold">To:</strong> {playerName || "Agent"} &lt;waitlist-pioneer@zomato.com&gt;
            </div>
            <div className="mt-0.5">
              <strong className="text-zdark font-semibold">Subject:</strong> Final Board Review Huddle: TOMORROW morning
            </div>
          </div>

          {/* Email Body */}
          <div className="font-body text-[14.5px] text-zdark leading-[1.8] font-medium whitespace-pre-line pl-0.5">
            Hi {playerName || "Agent"},
            {"\n\n"}
            Tomorrow morning, the Board of Directors &mdash; including Deepinder, Nidhi, and Sanjeev &mdash; will evaluate your performance in a final board huddle.
            {"\n\n"}
            We have calculated your active score. You currently sit at <strong className="text-zpurple font-bold">{currentRP} RP</strong>.
            {"\n\n"}
            As a reminder:
            &bull; <strong className="text-zgreen font-bold">800+ RP</strong> triggers a personal PPO from Deepinder.
            &bull; <strong className="text-zyellow font-bold">600 - 799 RP</strong> secures an extended evaluation internship.
            &bull; <strong className="text-zred font-bold">Below 600 RP</strong> means your internship ends tomorrow.
            {"\n\n"}
            Bring your best. Let&apos;s see what you built.
            {"\n\n"}
            Best regards,
            {"\n"}
            <strong className="text-zdark font-bold">Priya Kapoor</strong>
            {"\n"}
            Human Resources &bull; Zomato
          </div>
        </div>
      </div>

      {/* Level Recap Label */}
      <div className="px-4 mt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[12px] text-zgray uppercase leading-none">
          LEVEL 6 RECAP
        </span>
        <span className="font-body font-bold text-[14px] text-zpurple leading-none uppercase tracking-wide mt-1.5">
          Challenge 6.2
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-1 uppercase">
          Write Sharp Copy &bull; Completed
        </h1>
      </div>

      {/* Level Complete success Card */}
      <div className="mx-4 mt-3 bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between shadow-sm select-none">
        <div className="flex gap-3 items-center">
          <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
          <div className="flex flex-col pr-2">
            <span className="font-body font-bold text-[13px] text-zgreen tracking-wider uppercase leading-none">
              LEVEL 6 COMPLETE
            </span>
            <p className="text-[13px] text-zgray font-medium mt-1.5 leading-normal">
              Corporate-cringe copy flagged, rewrite prompt built using the Zomato formula, staging deployment updated and verified.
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
              6/7
            </span>
          </div>
          <div className="w-full">
            <div className="w-full bg-[#F5F5F5] h-2 rounded-full mt-2.5 overflow-hidden">
              <div className="bg-zred h-full rounded-full" style={{ width: `${(6 / 7) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA Bottom Bar */}
      <div className="fixed bottom-[64px] left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="Unlock Final Day Briefing"
          onClick={handleNextLevel}
        />
      </div>

      {/* Bottom Nav */}
      <BottomNav active="levels" />
    </div>
  );
}
