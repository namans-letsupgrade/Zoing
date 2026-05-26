"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, AlertCircle } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import CTAButton from "@/components/CTAButton";
import dynamic from "next/dynamic";
const ParticleBackground = dynamic(
  () => import("@/components/three/ParticleBackground"),
  { ssr: false }
);
import { screenTransition } from "@/lib/animations";

export default function BreakingNewsPage() {
  const router = useRouter();
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handleAccept = () => {
    screenTransition(() => {
      router.push("/intro/context");
    });
  };

  const fadeUpVariant = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body">
      {/* Background Particles */}
      <ParticleBackground color="#FF3008" count={120} opacity={0.08} />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 16 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-zdark text-white px-4 py-2.5 rounded-full shadow-lg text-[13px] font-semibold whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Layout */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between">
        <div>
          {/* Header */}
          <GameHeader showRP={false} />

          {/* Mission Progress */}
          <MissionProgress label="MISSION START" current={1} total={7} />

          {/* Content Body */}
          <div className="px-4 pt-5 pb-32 space-y-5">
            {/* BLOCK 1: Date */}
            <motion.div {...fadeUpVariant(0.1)} className="flex flex-col">
              <span className="font-display font-extrabold text-[34px] text-zdark leading-none">
                The Date:
              </span>
              <span className="font-display font-black text-[38px] text-zred leading-tight mt-1.5">
                Monday, June 2, 2025.
              </span>
              <span className="font-display font-black text-[38px] text-zred leading-none mt-1">
                9:00 AM.
              </span>
            </motion.div>

            {/* BLOCK 2: Press release drop info */}
            <motion.div
              {...fadeUpVariant(0.3)}
              className="flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-zred" />
              <span className="text-[14px] text-zgray font-medium">
                Swiggy just dropped a press release at{" "}
                <span className="font-bold text-zred">8:47 AM.</span>
              </span>
            </motion.div>

            {/* BLOCK 3: Press Release Card */}
            <motion.div
              initial={{ opacity: 0, y: 36, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
              className="bg-[#0A0A0A] rounded-[16px] overflow-hidden p-5 shadow-2xl relative"
            >
              {/* Card Header Row */}
              <div className="flex justify-between items-center w-full">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[#FF6B00] rounded-full flex items-center justify-center shrink-0">
                    <span className="font-body font-black text-white text-[13px]">
                      S
                    </span>
                  </div>
                  <span className="font-body font-bold text-[14px] text-white tracking-wide">
                    SWIGGY
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-[#2A2A2A] text-[#888888] text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider">
                    PRESS RELEASE
                  </span>
                  <span className="text-[#666666] text-[12px] font-mono">
                    8:47 AM
                  </span>
                </div>
              </div>

              {/* Card Content Row */}
              <div className="flex justify-between items-end mt-4">
                {/* Text Announcement */}
                <div className="flex flex-col">
                  <span className="font-body font-bold text-[24px] text-white leading-none">
                    Swiggy launches
                  </span>
                  <span className="font-display font-black text-[56px] text-[#FF6B00] leading-none mt-1">
                    TOING <span className="inline-block text-[38px] align-middle">⚡</span>
                  </span>
                  <div className="mt-4 space-y-1">
                    <div className="font-body font-bold text-[20px] text-white leading-tight">
                      8-minute delivery.
                    </div>
                    <div className="font-body font-bold text-[20px] text-white leading-tight">
                      Everywhere.
                    </div>
                    <div className="font-body font-bold text-[20px] text-[#FF6B00] leading-tight">
                      Starting today.
                    </div>
                  </div>
                </div>

                {/* Delivery Bot CSS Illustration */}
                <div className="w-[80px] h-[120px] relative shrink-0">
                  <div className="absolute top-2 left-[5px] w-[70px] h-[70px] bg-[#FF6B00] rounded-[10px] flex flex-col items-center justify-center shadow-lg animate-botFloat">
                    <span className="text-white font-display font-black text-[14px] tracking-wide leading-none">
                      TOING
                    </span>
                    <span className="text-white text-[20px] mt-0.5">⚡</span>
                    {/* Bot Legs */}
                    <div className="absolute bottom-[-24px] left-[15px] right-[15px] flex justify-between">
                      <div className="w-1.5 h-6 bg-[#FF6B00] rounded-b-full shadow-[0_0_8px_#FF6B00]"></div>
                      <div className="w-1.5 h-6 bg-[#FF6B00] rounded-b-full shadow-[0_0_8px_#FF6B00]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* BLOCK 4: Alert Card */}
            <motion.div
              {...fadeUpVariant(0.7)}
              className="bg-[#FFF0EE] border border-[#FFD0C8] rounded-[14px] p-4 flex gap-3 items-start shadow-sm"
            >
              <AlertCircle className="w-7 h-7 text-zred shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="font-body font-bold text-[16px] text-zdark leading-tight">
                  The industry is changing.
                </span>
                <span className="font-body text-[13px] text-zgray leading-relaxed mt-1">
                  Zomato&apos;s leadership is panicking. They need an answer.
                </span>
              </div>
            </motion.div>

            {/* BLOCK 5: Highlight callout */}
            <motion.div {...fadeUpVariant(0.9)} className="text-center py-4">
              <span className="block font-body font-extrabold text-[22px] text-zdark leading-tight">
                They picked you.
              </span>
              <span className="block font-body text-[14px] text-zgray mt-1.5">
                Are you ready to build Zoing and fight back?
              </span>
            </motion.div>
          </div>
        </div>

        {/* STICKY BOTTOM BUTTONS */}
        <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 space-y-2 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
          <CTAButton
            label="Yes, I accept the mission"
            onClick={handleAccept}
          />
          <CTAButton
            variant="ghost"
            label="No thanks"
            onClick={() => showToast("You need this mission!")}
          />
        </div>
      </div>
    </div>
  );
}
