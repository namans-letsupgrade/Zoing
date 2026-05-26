"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import {
  CheckCircle,
  Star,
  Clock,
  XCircle,
  Shield,
  Zap,
  Code2,
  Camera,
  PhoneOff,
  Lightbulb,
  Flag,
  TrendingUp,
  BarChart3,
  Users,
  FileText,
  Mail,
  Phone,
  UserX,
  Brain,
} from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import CharacterAvatar from "@/components/CharacterAvatar";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function RPExplanationPage() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const [step, setStep] = useState(0);

  const handleNextStep = (next: number) => {
    setStep(next);
  };

  const handleFinalRedirect = () => {
    screenTransition(() => {
      router.push("/intro/endings");
    });
  };

  // GSAP animation for Step 0 RP Count
  useEffect(() => {
    if (step === 0) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: currentRP,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => {
          const el = document.getElementById("rp-count");
          if (el) el.textContent = Math.round(obj.val).toString();
        },
      });
    }
  }, [step, currentRP]);

  const slideTransition = {
    initial: { x: 50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
    transition: { duration: 0.35, ease: "easeInOut" as const },
  };

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Dynamic Step Layout */}
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="step-0" {...slideTransition}>
            {/* Header & Progress */}
            <GameHeader />
            <MissionProgress label="MISSION START" current={3} total={7} />

            {/* STEP 0: How RP Works */}
            <h1 className="font-display font-black text-[40px] text-zdark leading-none mt-4 px-4 uppercase">
              THE REPUTATION
            </h1>
            <h2 className="font-display font-black text-[40px] text-zred leading-none px-4 uppercase">
              POINTS SYSTEM
            </h2>

            {/* Nidhi Onboarding Quote */}
            <div className="mx-4 mt-4 bg-white border border-[#EEEEEE] rounded-[14px] p-4 relative shadow-sm select-none">
              <span className="absolute top-1 left-2 font-display text-[64px] text-zred opacity-10 leading-none">
                &ldquo;
              </span>
              <div className="flex gap-3 items-start relative z-10">
                <CharacterAvatar character="nidhi" size={48} />
                <div className="flex-col">
                  <p className="font-body italic text-[15px] text-zdark leading-[1.8]">
                    At Zomato, we don&apos;t do annual reviews. We watch what you build. Every day.
                  </p>
                  <p className="font-body text-[12px] text-zgray mt-2 font-semibold not-italic">
                    &mdash; Ms. Nidhi, Day 1 onboarding call
                  </p>
                </div>
              </div>
            </div>

            {/* YOUR RP Counter Card */}
            <div className="mx-4 mt-3 bg-white border border-[#EEEEEE] rounded-[14px] p-4 shadow-sm select-none">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-zred bg-opacity-10 rounded-full flex items-center justify-center text-zred shrink-0">
                  <Shield className="w-6.5 h-6.5 fill-zred/10" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span
                    id="rp-count"
                    className="font-display font-black text-[56px] text-zred leading-none"
                  >
                    0
                  </span>
                  <span className="font-display font-semibold text-[28px] text-zmuted">
                    /1000
                  </span>
                </div>
              </div>
              <p className="font-body text-[13px] text-zgray mt-3 leading-relaxed">
                Every action you take affects your RP.
              </p>
              <p className="font-body text-[13px] text-zgray mt-1 leading-relaxed">
                High RP gets you the PPO. Low RP gets you... let&apos;s not talk about that.
              </p>
            </div>

            {/* Subtitle */}
            <div className="px-4 mt-6">
              <span className="font-body font-bold text-[11px] text-zmuted tracking-[0.12em] uppercase">
                HOW RP WORKS
              </span>
            </div>

            {/* 4 Action Rules Rows */}
            <div className="mx-4 mt-3.5 space-y-2">
              {/* Row 1 */}
              <div className="bg-white border border-[#EEEEEE] rounded-[12px] p-4 flex items-center gap-3 shadow-sm select-none">
                <div className="w-8 h-8 bg-[#E8F8EE] rounded-full p-1.5 flex items-center justify-center text-zgreen shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="flex-col">
                  <div className="font-body font-bold text-[14px] text-zdark leading-none">
                    Complete a challenge
                  </div>
                  <div className="font-body text-[12px] text-zgray mt-1 leading-none">
                    Finish a challenge the right way.
                  </div>
                </div>
                <span className="font-body font-bold text-[14px] text-zgreen ml-auto shrink-0">
                  +50 RP
                </span>
              </div>

              {/* Row 2 */}
              <div className="bg-white border border-[#EEEEEE] rounded-[12px] p-4 flex items-center gap-3 shadow-sm select-none">
                <div className="w-8 h-8 bg-[#FFFBEE] rounded-full p-1.5 flex items-center justify-center text-zyellow shrink-0">
                  <Star className="w-5 h-5 fill-zyellow/20" />
                </div>
                <div className="flex-col">
                  <div className="font-body font-bold text-[14px] text-zdark leading-none">
                    Do it exceptionally well
                  </div>
                  <div className="font-body text-[12px] text-zgray mt-1 leading-none">
                    Go above and beyond.
                  </div>
                </div>
                <span className="font-body font-bold text-[14px] text-zgreen ml-auto shrink-0">
                  +100 RP
                </span>
              </div>

              {/* Row 3 */}
              <div className="bg-white border border-[#EEEEEE] rounded-[12px] p-4 flex items-center gap-3 shadow-sm select-none">
                <div className="w-8 h-8 bg-[#FFFBEE] rounded-full p-1.5 flex items-center justify-center text-zyellow shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-col">
                  <div className="font-body font-bold text-[14px] text-zdark leading-none">
                    Be late
                  </div>
                  <div className="font-body text-[12px] text-zgray mt-1 leading-none">
                    Take too long to complete.
                  </div>
                </div>
                <span className="font-body font-bold text-[14px] text-zred ml-auto shrink-0">
                  -25 RP
                </span>
              </div>

              {/* Row 4 */}
              <div className="bg-white border border-[#EEEEEE] rounded-[12px] p-4 flex items-center gap-3 shadow-sm select-none">
                <div className="w-8 h-8 bg-[#FFF0EE] rounded-full p-1.5 flex items-center justify-center text-zred shrink-0">
                  <XCircle className="w-5 h-5" />
                </div>
                <div className="flex-col">
                  <div className="font-body font-bold text-[14px] text-zdark leading-none">
                    Submit poor quality work
                  </div>
                  <div className="font-body text-[12px] text-zgray mt-1 leading-none">
                    Low effort.
                  </div>
                </div>
                <span className="font-body font-bold text-[14px] text-zred ml-auto shrink-0">
                  -50 RP
                </span>
              </div>
            </div>

            {/* Why RP Matters Card */}
            <div className="mx-4 mt-3 bg-[#FFF0EE] rounded-[14px] p-4 flex gap-3 items-center shadow-sm select-none">
              <Shield className="w-6 h-6 text-zred shrink-0" />
              <div className="flex-1">
                <div className="font-body font-bold text-[14px] text-zred leading-none">
                  Why RP matters?
                </div>
                <p className="font-body text-[13px] text-zgray mt-1 leading-relaxed">
                  Your RP decides your journey at Zomato. Keep it high. Build trust. Earn your place.
                </p>
              </div>

              {/* CSS Trophy Icon */}
              <div className="w-12 h-10 flex items-end justify-between px-1 shrink-0">
                <div className="w-2.5 bg-zred/30 rounded-t-sm" style={{ height: "16px" }}></div>
                <div className="w-2.5 bg-zred/60 rounded-t-sm" style={{ height: "24px" }}></div>
                <div className="w-2.5 bg-zred rounded-t-sm" style={{ height: "32px" }}></div>
              </div>
            </div>

            {/* STEP 0 BUTTON */}
            <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
              <CTAButton
                label="Got it. I'll earn my RP"
                onClick={() => handleNextStep(1)}
              />
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="step-1" {...slideTransition}>
            {/* Header & Progress */}
            <GameHeader />
            <MissionProgress label="MISSION START" current={3} total={7} />

            {/* STEP 1: Starting RP card */}
            <div className="mx-4 mt-4 bg-white border border-[#EEEEEE] rounded-[14px] p-4 flex items-center justify-between shadow-sm select-none">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-zred bg-opacity-10 rounded-full flex items-center justify-center text-zred">
                  <Shield className="w-5.5 h-5.5 fill-zred/10" />
                </div>
                <div className="flex flex-col">
                  <span className="font-body font-bold text-[11px] text-zmuted uppercase tracking-wider leading-none">
                    Starting RP
                  </span>
                  <span className="font-display font-black text-[52px] text-zred leading-none mt-1">
                    500
                  </span>
                </div>
              </div>
              <div className="w-1/2 border-l border-[#EEEEEE] pl-4 font-body text-[12px] text-zgray leading-[1.5]">
                You earned this just by getting selected as Intern of the Year.
              </div>
            </div>

            {/* Label */}
            <div className="px-4 mt-6">
              <span className="font-body font-bold text-[11px] text-zmuted tracking-[0.12em] uppercase">
                ACTIONS & RP CHANGES
              </span>
            </div>

            {/* 9-ROW TABLE */}
            <div className="mx-4 mt-3 bg-white border border-[#EEEEEE] rounded-[14px] overflow-hidden divide-y divide-[#EEEEEE] shadow-sm select-none">
              {[
                {
                  icon: CheckCircle,
                  iconClass: "bg-[#E8F8EE] text-zgreen",
                  title: "Challenge completed",
                  sub: "Standard completion reward",
                  delta: "+50 RP",
                  deltaClass: "text-zgreen",
                },
                {
                  icon: Phone,
                  iconClass: "bg-[#F0EEFF] text-zpurple",
                  title: "Manager call passed",
                  sub: "Successful sync-up call",
                  delta: "+75 RP",
                  deltaClass: "text-zgreen",
                },
                {
                  icon: Zap,
                  iconClass: "bg-[#FFFBEE] text-zyellow",
                  title: "Challenge completed fast",
                  sub: "Speed bonus reward",
                  delta: "+25 bonus RP",
                  deltaClass: "text-zgreen",
                },
                {
                  icon: Code2,
                  iconClass: "bg-[#EEF3FF] text-zblue",
                  title: "Code uploaded clean",
                  sub: "No warnings from build checks",
                  delta: "+40 RP",
                  deltaClass: "text-zgreen",
                },
                {
                  icon: Camera,
                  iconClass: "bg-[#FFF0EE] text-zred",
                  title: "Screenshot rejected",
                  sub: "Incorrect page state/visuals",
                  delta: "-30 RP",
                  deltaClass: "text-zred",
                },
                {
                  icon: PhoneOff,
                  iconClass: "bg-[#FFF0EE] text-zred",
                  title: "Manager call failed",
                  sub: "Missed huddle or wrong answers",
                  delta: "-50 RP",
                  deltaClass: "text-zred",
                },
                {
                  icon: Lightbulb,
                  iconClass: "bg-[#FFFBEE] text-zyellow",
                  title: "Hint used",
                  sub: "Requesting assistance",
                  delta: "-10 RP",
                  deltaClass: "text-zred",
                },
                {
                  icon: Flag,
                  iconClass: "bg-[#F5F5F5] text-zmuted",
                  title: "Level skipped",
                  sub: "Forfeiting level objectives",
                  delta: "-100 RP",
                  deltaClass: "text-zred",
                },
                {
                  icon: TrendingUp,
                  iconClass: "bg-[#F5F5F5] text-zmuted",
                  title: "Rohan posts Toing growth",
                  sub: "pressure increases ⚠️",
                  delta: "0 RP",
                  deltaClass: "text-zgray",
                },
              ].map((row, idx) => {
                const RowIcon = row.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 px-4 py-[12px] text-zdark"
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${row.iconClass}`}
                    >
                      <RowIcon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-body font-bold text-[14px] text-zdark leading-none">
                        {row.title}
                      </span>
                      <span className="font-body text-[11px] text-zgray mt-1 leading-none">
                        {row.sub}
                      </span>
                    </div>
                    <span
                      className={`font-body font-bold text-[14px] ml-auto shrink-0 ${row.deltaClass}`}
                    >
                      {row.delta}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Card warning */}
            <div className="mx-4 mt-3 bg-[#FFF0EE] rounded-[14px] p-4 flex gap-3 items-center shadow-sm select-none">
              <Shield className="w-5.5 h-5.5 text-zred shrink-0" />
              <div className="font-body text-[13px] text-zgray leading-relaxed font-medium">
                Your RP decides your journey. High RP = Trust. Low RP = Warnings
                & risk.
              </div>
            </div>

            {/* STEP 1 BUTTON */}
            <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
              <CTAButton
                label="Understood. Show me the stakes"
                onClick={() => handleNextStep(2)}
              />
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step-2" {...slideTransition}>
            {/* Header & Progress */}
            <GameHeader />
            <MissionProgress label="MISSION START" current={3} total={7} />

            {/* STEP 2: RP Thresholds */}
            <div className="px-4 mt-4 flex items-center gap-3 select-none">
              <BarChart3 className="w-8 h-8 text-zred shrink-0" />
              <h1 className="font-display font-black text-[34px] text-zdark leading-none uppercase">
                RP THRESHOLDS
              </h1>
            </div>
            <p className="font-body text-[14px] text-zgray px-4 mt-2 leading-none">
              Your RP decides your status at Zomato.
            </p>

            {/* 5-ROW TABLE */}
            <div className="mx-4 mt-4 bg-white border border-zborder rounded-[14px] overflow-hidden shadow-sm select-none">
              {/* Header Row */}
              <div className="bg-zred flex px-4 py-3 items-center">
                <span className="font-body font-bold text-[10px] text-white tracking-wider uppercase flex-1">
                  RP RANGE
                </span>
                <span className="font-body font-bold text-[10px] text-white tracking-wider uppercase flex-1 pl-2">
                  STATUS
                </span>
                <span className="font-body font-bold text-[10px] text-white tracking-wider uppercase flex-1 pl-4">
                  WHAT HAPPENS
                </span>
              </div>

              {/* Data Rows */}
              {[
                {
                  range: "900 – 1000",
                  rangeColor: "text-zgreen",
                  status: "Star Intern",
                  statusClass: "bg-[#E8F8EE] text-zgreen",
                  happens: "Deepinder mentions you in all-hands",
                  icon: Users,
                },
                {
                  range: "700 – 899",
                  rangeColor: "text-zgreen",
                  status: "Solid Performer",
                  statusClass: "bg-[#E8F8EE] text-zgreen",
                  happens: "PPO consideration begins",
                  icon: FileText,
                },
                {
                  range: "500 – 699",
                  rangeColor: "text-zyellow",
                  status: "On Watch",
                  statusClass: "bg-[#FFFBEE] text-zyellow",
                  happens: "Priya sends check-in email",
                  icon: Mail,
                },
                {
                  range: "300 – 499",
                  rangeColor: "text-[#E07000]",
                  status: "Probation",
                  statusClass: "bg-[#FFF3E8] text-[#E07000]",
                  happens: "Ms. Nidhi calls. Tone is serious.",
                  icon: Phone,
                },
                {
                  range: "Below 300",
                  rangeColor: "text-zred",
                  status: "Termination Risk",
                  statusClass: "bg-[#FFF0EE] text-zred",
                  happens: "HR initiates exit process",
                  icon: UserX,
                },
              ].map((row, idx) => {
                const RowIcon = row.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center px-4 py-4 border-b border-[#EEEEEE] last:border-b-0 gap-3 text-zdark"
                  >
                    {/* Range */}
                    <span className={`font-display font-bold text-[16px] w-[90px] shrink-0 ${row.rangeColor}`}>
                      {row.range}
                    </span>

                    {/* Status Badge */}
                    <div className="flex-1 min-w-0 pl-1">
                      <span className={`inline-block truncate rounded-full text-[11px] font-bold px-2.5 py-1 ${row.statusClass}`}>
                        {row.status}
                      </span>
                    </div>

                    {/* What happens */}
                    <div className="flex-1 font-body text-[12px] text-zgray leading-tight flex items-center justify-between gap-1.5 pl-2">
                      <span className="truncate">{row.happens}</span>
                      <RowIcon className="w-4 h-4 text-zgray shrink-0" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* TWO INFO CARDS */}
            <div className="mx-4 mt-3 space-y-2 select-none">
              {/* Card 1 */}
              <div className="bg-[#FFF0EE] rounded-[14px] p-4 flex gap-3 justify-between items-center shadow-sm">
                <div className="flex gap-3 items-start">
                  <Shield className="w-5.5 h-5.5 text-zred shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-body font-bold text-[14px] text-zred leading-none">
                      Every decision matters
                    </span>
                    <span className="font-body text-[12px] text-zgray leading-relaxed mt-1.5">
                      Build. Ship. Impress. That&apos;s how you earn trust (and RP).
                    </span>
                  </div>
                </div>

                {/* CSS Bar Chart */}
                <div className="w-10 h-8 flex items-end justify-between px-0.5 shrink-0 opacity-20">
                  <div className="w-2 bg-zred rounded-t-sm" style={{ height: "10px" }}></div>
                  <div className="w-2 bg-zred rounded-t-sm" style={{ height: "20px" }}></div>
                  <div className="w-2 bg-zred rounded-t-sm" style={{ height: "30px" }}></div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white border border-[#EEEEEE] rounded-[14px] p-4 flex gap-3 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-zdark shrink-0">
                  <Brain className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-body font-bold text-[14px] text-zdark leading-none">
                    Pro Tip
                  </span>
                  <span className="font-body text-[12px] text-zgray leading-relaxed mt-1.5">
                    High RP opens doors. Keep it up. The spotlight is yours.
                  </span>
                </div>
              </div>
            </div>

            {/* STEP 2 REDIRECT BUTTON */}
            <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
              <CTAButton
                label="Got it. Let's build my RP"
                onClick={handleFinalRedirect}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
