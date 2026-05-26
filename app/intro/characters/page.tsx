"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Users,
  Video,
  Phone,
  Hash,
  Mail,
  BarChart3,
  Shield,
  ChevronRight,
} from "lucide-react";

const LinkedInIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);
import CharacterAvatar from "@/components/CharacterAvatar";
import BottomNav from "@/components/BottomNav";
import { screenTransition } from "@/lib/animations";

export default function CharacterRosterPage() {
  const router = useRouter();
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };



  const handleBack = () => {
    screenTransition(() => {
      router.push("/intro/context");
    });
  };

  const handleNavigateRP = () => {
    screenTransition(() => {
      router.push("/intro/rp");
    });
  };

  const characters = [
    {
      key: "deepinder" as const,
      name: "Deepinder Goyal",
      pill: "Zomato CEO",
      pillClass: "bg-zred text-white",
      sub: "Opening video briefing. Final Day 7 board review. PPO decision.",
      Icon: Video,
      iconClass: "bg-[#FFF0EE] text-zred",
    },
    {
      key: "nidhi" as const,
      name: "Ms. Nidhi Sharma",
      pill: "Your Manager",
      pillClass: "bg-zred text-white",
      sub: "After every level — phone call check-in. Praises or warns.",
      Icon: Phone,
      iconClass: "bg-[#FFF0EE] text-zred",
    },
    {
      key: "ankit" as const,
      name: "Ankit Bhati",
      pill: "Your Mentor",
      pillClass: "bg-[#FFF3CC] text-[#8B6300]",
      sub: "When you're stuck — casual Slack message with a tip.",
      Icon: Hash,
      iconClass: "bg-[#FFF3CC] text-[#8B6300]",
    },
    {
      key: "priya" as const,
      name: "Priya Kapoor",
      pill: "HR",
      pillClass: "bg-[#F0EEFF] text-zpurple",
      sub: "Sends formal warnings when RP drops too low. Issues PPO letter.",
      Icon: Mail,
      iconClass: "bg-[#F0EEFF] text-zpurple",
    },
    {
      key: "sanjeev" as const,
      name: "Sanjeev Mehta",
      pill: "Board Investor",
      pillClass: "bg-[#EEF3FF] text-zblue",
      sub: "Appears at Level 4 and 6 — pressure from the top.",
      Icon: BarChart3,
      iconClass: "bg-zblue-bg text-zblue",
    },
    {
      key: "rohan" as const,
      name: "Rohan from Toing",
      pill: "Competitor PM",
      pillClass: "bg-[#1A1A1A] text-white",
      sub: "Taunts you on LinkedIn when you're slow. Real pressure.",
      Icon: LinkedInIcon,
      iconClass: "bg-[#F0F0F0] text-zdark",
    },
  ];

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[76px] left-4 right-4 z-50 flex justify-center"
          >
            <div className="bg-zdark text-white px-4 py-2.5 rounded-full shadow-lg text-[13px] font-semibold text-center max-w-full">
              {toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CUSTOM HEADER */}
      <header className="sticky top-0 z-50 w-full h-[64px] bg-white border-b border-[#EEEEEE] px-4 flex items-center justify-between select-none">
        <button
          onClick={handleBack}
          className="w-10 h-10 flex items-center justify-start text-zdark focus:outline-none"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Center: ZOING Logo */}
        <span className="font-display font-black text-[22px] text-zred tracking-tight leading-none">
          ZOING
        </span>

        {/* Right: XP Badge */}
        <div className="bg-[#F5F5F5] rounded-full px-3 py-1 flex items-center gap-1 shrink-0">
          <span className="font-body font-bold text-[13px] text-zgray leading-none">
            1250
          </span>
          <span className="font-body font-medium text-[11px] text-zmuted leading-none">
            XP
          </span>
        </div>
      </header>

      {/* TITLE CONTAINER */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="px-4 pt-5 text-center flex flex-col items-center select-none"
      >
        <div className="flex items-center gap-2">
          <Users className="w-6.5 h-6.5 text-zdark shrink-0" />
          <h1 className="font-display font-extrabold text-[26px] text-zdark leading-none">
            Meet the Characters
          </h1>
        </div>
        <p className="font-body text-[14px] text-zgray mt-3 leading-relaxed">
          You&apos;ll meet these people on your mission.
        </p>
        <p className="font-body text-[14px] text-zgray mt-0.5 leading-relaxed">
          They&apos;ll guide you, test you, and push you.
        </p>
      </motion.div>

      {/* CHARACTER LIST */}
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.06,
              delayChildren: 0.15,
            },
          },
        }}
        initial="hidden"
        animate="visible"
        className="px-4 mt-6 divide-y divide-[#EEEEEE]"
      >
        {characters.map((char) => {
          const ActionIcon = char.Icon;
          return (
            <motion.div
              key={char.key}
              variants={{
                hidden: { opacity: 0, x: 30 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.35, ease: "easeOut" },
                },
              }}
              onClick={() => showToast(`You'll meet ${char.name} during the mission! 👀`)}
              className="flex items-center gap-3 py-4 cursor-pointer hover:bg-[#FAFAFA] rounded-lg px-2 transition-colors duration-150 select-none"
            >
              {/* Avatar */}
              <CharacterAvatar character={char.key} size={64} />

              {/* Text Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-body font-bold text-[16px] text-zdark truncate">
                    {char.name}
                  </span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded leading-none shrink-0 ${char.pillClass}`}>
                    {char.pill}
                  </span>
                </div>
                <p className="font-body text-[12px] text-zgray leading-tight mt-1.5">
                  {char.sub}
                </p>
              </div>

              {/* Action Button Icon */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${char.iconClass}`}>
                <ActionIcon className="w-4 h-4" />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* STICKY REMINDER BOX */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.5, ease: "easeOut" }}
        onClick={handleNavigateRP}
        className="fixed bottom-20 left-4 right-4 bg-[#FFF0EE] border border-[#FFD0C8] rounded-[14px] p-3.5 flex items-center gap-3 cursor-pointer shadow-md hover:bg-[#FFEAE6] transition-colors duration-150 z-30 select-none"
      >
        <div className="w-8 h-8 rounded-full bg-zred bg-opacity-10 flex items-center justify-center text-zred shrink-0">
          <Shield className="w-4.5 h-4.5 fill-zred/10" />
        </div>
        <div className="flex-1 font-body text-[12px] text-zdark leading-relaxed font-medium">
          Remember: Your relationships affect your journey. Keep your RP high.
          Your PPO depends on it.
        </div>
        <ChevronRight className="w-5 h-5 text-zgray shrink-0" />
      </motion.div>

      {/* BOTTOM NAVIGATION BAR */}
      <BottomNav active="levels" />
    </div>
  );
}
