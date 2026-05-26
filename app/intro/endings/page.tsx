"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, Info, Star } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import CharacterAvatar from "@/components/CharacterAvatar";
import BottomNav from "@/components/BottomNav";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Day7OutcomesPreviewPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);

  const handleStartMission = () => {
    screenTransition(() => {
      router.push("/onboarding/video");
    });
  };

  const fadeDownVariant = {
    initial: { opacity: 0, y: -24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" as const },
  };

  const slideRightVariant = (delay: number) => ({
    initial: { opacity: 0, x: -36 },
    animate: { opacity: 1, x: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-36">
      {/* Header */}
      <GameHeader showRP={false} />

      {/* Mission Progress */}
      <MissionProgress label="OUTCOMES PREVIEW" current={7} total={7} />

      {/* Title Section */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeDownVariant}
        className="px-4 pt-4"
      >
        <h1 className="font-display font-black text-[34px] text-zdark leading-tight uppercase">
          FINAL RP AT END OF
        </h1>
        <h2 className="font-display font-black text-[34px] text-zred leading-tight uppercase">
          DAY 7
        </h2>
        <p className="text-[14px] text-zgray font-medium mt-2 leading-relaxed">
          Your journey ends here. Your RP decides what happens next.
        </p>
      </motion.div>

      {/* Three Outcome Cards */}
      <div className="px-4 mt-5 space-y-3">
        {/* CARD 1: PPO */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={slideRightVariant(0.1)}
          className="bg-white border-2 border-zgreen rounded-[18px] p-5 relative overflow-hidden shadow-sm"
        >
          {/* Confetti dot grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle, #1A7A3A 0px, #1A7A3A 1px, transparent 1.5px, transparent 10px)",
              backgroundSize: "10px 10px",
            }}
          />

          <div className="relative z-10 flex flex-col items-start pr-16 w-full">
            {/* Box icon */}
            <div className="bg-[#E8F8EE] rounded-[12px] w-[56px] h-[56px] flex items-center justify-center shrink-0">
              <div className="relative w-8 h-8 flex items-center justify-center text-zgreen">
                <Shield className="w-8 h-8 text-zgreen fill-zgreen/10" />
                <span className="absolute text-[12px] font-bold text-zgreen mt-[-2px]">&#9733;</span>
              </div>
            </div>

            <span className="font-display font-black text-[40px] text-zgreen leading-none mt-3">
              800+
            </span>
            <span className="font-body font-bold text-[12px] text-zgreen tracking-wider uppercase mt-1">
              PPO OFFERED
            </span>
            <span className="text-[12px] text-zgray font-medium">
              by Deepinder personally
            </span>
            <p className="text-[13px] text-zgray mt-3 leading-[1.6] font-medium">
              You didn&apos;t just complete the challenge. You proved you belong here.
            </p>
          </div>

          {/* Absolute avatar & pill */}
          <div className="absolute right-3 bottom-10 z-10">
            <CharacterAvatar character="deepinder" size={72} />
          </div>
          <div className="bg-zgreen text-white text-[10px] font-bold rounded-full px-3 py-1 absolute right-2 bottom-2 z-10 shadow-sm uppercase tracking-wider">
            THE BUILDER ZOMATO NEEDS
          </div>
        </motion.div>

        {/* CARD 2: EXTENDED */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={slideRightVariant(0.2)}
          className="bg-white border-2 border-[#D4900A] rounded-[18px] p-5 relative overflow-hidden shadow-sm"
        >
          <div className="relative z-10 flex flex-col items-start pr-16 w-full">
            <div className="bg-[#FFFBEE] rounded-[12px] w-[56px] h-[56px] flex items-center justify-center shrink-0">
              <div className="relative w-8 h-8 flex items-center justify-center text-[#D4900A]">
                <Shield className="w-8 h-8 text-[#B8860B] fill-[#B8860B]/10" />
                <span className="absolute text-[12px] font-bold text-[#B8860B] mt-[-2px]">&#10003;</span>
              </div>
            </div>

            <span className="font-display font-black text-[36px] text-[#BA7517] leading-none mt-3">
              600 – 799
            </span>
            <span className="font-body font-bold text-[12px] text-[#BABA22] text-[#BA7517] tracking-wider uppercase mt-1">
              EXTENDED INTERNSHIP.
            </span>
            <span className="font-body font-bold text-[11px] text-[#BA7517] tracking-wider uppercase leading-none">
              NO PPO YET.
            </span>
            <p className="text-[13px] text-zgray mt-3 leading-[1.6] font-medium">
              Good work, Agent. Keep building. The bar is high at Zomato.
            </p>
          </div>

          {/* Absolute avatar & pill */}
          <div className="absolute right-3 bottom-10 z-10">
            <CharacterAvatar character="nidhi" size={64} />
          </div>
          <div className="bg-[#BA7517] text-white text-[10px] font-bold rounded-full px-3 py-1 absolute right-2 bottom-2 z-10 shadow-sm uppercase tracking-wider">
            KEEP GOING. DON&apos;T STOP NOW.
          </div>
        </motion.div>

        {/* CARD 3: REJECTED */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={slideRightVariant(0.3)}
          className="bg-white border-2 border-zred rounded-[18px] p-5 relative overflow-hidden shadow-sm"
        >
          <div className="relative z-10 flex flex-col items-start pr-16 w-full">
            <div className="bg-[#FFF0EE] rounded-[12px] w-[56px] h-[56px] flex items-center justify-center shrink-0">
              <div className="relative w-8 h-8 flex items-center justify-center text-zred">
                <Shield className="w-8 h-8 text-zred fill-zred/10" />
                <span className="absolute text-[12px] font-black text-zred mt-[-1px]">X</span>
              </div>
            </div>

            <span className="font-display font-black text-[36px] text-zred leading-none mt-3">
              BELOW 600
            </span>
            
            <div className="border-l-[3px] border-zred pl-3 mt-3">
              <p className="font-body text-[14px] font-semibold leading-[1.7] italic text-zdark">
                &ldquo;We have to let you go, Agent {playerName || "Ayush"}. Toing won this round.&rdquo;
              </p>
            </div>

            <p className="text-[13px] text-zgray mt-2 leading-[1.6] font-medium">
              Better luck next time. This industry moves fast.
            </p>
          </div>

          {/* Absolute avatar & pill */}
          <div className="absolute right-3 bottom-10 z-10">
            <CharacterAvatar character="priya" size={64} />
          </div>
          <div className="bg-zred text-white text-[10px] font-bold rounded-full px-3 py-1 absolute right-2 bottom-2 z-10 shadow-sm uppercase tracking-wider">
            MISSION FAILED
          </div>
        </motion.div>
      </div>

      {/* REMEMBER CARD */}
      <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] p-4 flex gap-3 shadow-sm select-none">
        <div className="bg-[#F5F5F5] rounded-full p-1.5 text-zmuted w-[32px] h-[32px] flex items-center justify-center shrink-0">
          <Info className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-body font-bold text-[15px] text-zdark">
            Remember
          </span>
          <p className="text-[13px] text-zgray mt-1 leading-[1.6] font-medium">
            RP is not just points. It&apos;s proof that you can ship. Under pressure. With impact. Zomato only keeps builders.
          </p>
        </div>
        <Star className="w-4 h-4 text-zmuted ml-auto mt-0.5 shrink-0" />
      </div>

      {/* Sticky CTA bottom bar */}
      <div className="fixed bottom-[64px] left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <CTAButton
          label="I&apos;m ready to earn my RP"
          onClick={handleStartMission}
        />
      </div>

      {/* Bottom Nav */}
      <BottomNav active="rp" />
    </div>
  );
}
