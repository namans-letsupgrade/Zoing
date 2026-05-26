"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Shield, CheckCircle, Clock, X } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import CTAButton from "@/components/CTAButton";
import { useGame } from "@/lib/store";
import { screenTransition, slackReveal } from "@/lib/animations";

export default function DeepinderVideoPage() {
  const router = useRouter();
  const completeChallenge = useGame((state) => state.completeChallenge);
  const currentRP = useGame((state) => state.currentRP);

  const [showTranscript, setShowTranscript] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [mounted, setMounted] = useState(false);

  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && quoteRef.current) {
      slackReveal(quoteRef.current);
    }
  }, [mounted]);

  const handleAccept = () => {
    completeChallenge("onboarding");
    screenTransition(() => {
      router.push("/onboarding/welcome");
    });
  };

  const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.4 },
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  const slideUp = (delay: number) => ({
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Mission Progress */}
      <MissionProgress label="MISSION START" current={1} total={7} />

      {/* TOP LABEL */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeIn}
        className="px-4 pt-4 flex gap-2 items-center"
      >
        <MapPin className="w-4 h-4 text-zred" />
        <span className="font-body font-bold text-[11px] text-zred tracking-[0.1em] uppercase">
          ONBOARDING &mdash; Monday 9:00 AM
        </span>
      </motion.div>

      {/* TITLE */}
      <motion.div
        {...fadeUp(0.1)}
        className="px-4 mt-2 font-display font-extrabold text-[26px] text-zdark leading-tight"
      >
        [VIDEO MESSAGE FROM <span className="text-zred font-black">DEEPINDER</span>]
      </motion.div>

      {/* VIDEO CARD */}
      <motion.div
        {...slideUp(0.2)}
        onClick={() => setShowTranscript(true)}
        className="mx-4 mt-3 rounded-[16px] overflow-hidden h-[220px] relative shrink-0 shadow-lg cursor-pointer group"
        style={{
          background: "linear-gradient(145deg, #7A0000 0%, #3A0000 50%, #1A0000 100%)",
        }}
      >
        {/* Zomato watermark */}
        <div className="absolute inset-0 flex items-center justify-center select-none z-0">
          <span className="font-display font-black text-[80px] text-white opacity-[0.06] tracking-widest uppercase">
            zomato
          </span>
        </div>

        {/* Ambient glow decoration */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black opacity-30 z-10" />

        {/* Play button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[64px] h-[64px] bg-white bg-opacity-95 rounded-full flex items-center justify-center cursor-pointer shadow-xl transition-all duration-300 group-hover:scale-105 active:scale-95 z-20">
          <div className="w-0 h-0 border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent border-l-[22px] border-l-zred ml-1.5" />
        </div>

        {/* Subtitle helper */}
        <div className="absolute bottom-3 left-0 right-0 text-center z-20">
          <span className="text-white text-[12px] opacity-60 font-medium tracking-wide uppercase">
            Click to watch message
          </span>
        </div>
      </motion.div>

      {/* QUOTE BLOCK */}
      <motion.div
        {...fadeUp(0.3)}
        className="mx-4 mt-4 bg-white border-l-[4px] border-zred rounded-r-[14px] p-5 shadow-sm relative overflow-hidden select-none"
      >
        {/* Quotes Icons */}
        <span className="absolute top-1 left-2 font-display text-[52px] text-zred opacity-10 leading-none">
          &ldquo;
        </span>

        {/* Text Body */}
        <div ref={quoteRef} className="relative z-10 font-body text-[15px] text-zdark leading-[1.9] font-medium pr-4">
          <p className="slack-line">&ldquo;Hey. Welcome to Zomato.&rdquo;</p>
          <p className="slack-line mt-3">
            &ldquo;Normally I don&apos;t do onboarding videos &mdash; but today is not a normal day.&rdquo;
          </p>
          <p className="slack-line mt-3">
            &ldquo;You&apos;ve seen the news. Toing launched this morning. 8-minute delivery.&rdquo;
          </p>
          <p className="slack-line mt-3">
            &ldquo;We&apos;ve been working on our answer for 6 months &mdash; but the team is stretched thin.&rdquo;
          </p>
          <p className="slack-line mt-3">
            &ldquo;Your manager Nidhi told me about you. She said you&apos;re the kind of person who figures things out.&rdquo;
          </p>
          <p className="slack-line mt-3">
            &ldquo;I&apos;m giving you one project. Build <strong className="text-zred font-extrabold">ZOING</strong> &mdash; our answer to Toing.&rdquo;
          </p>
          <p className="slack-line mt-3 text-zred font-bold">
            &ldquo;You have 7 days.&rdquo;
          </p>
          <p className="slack-line mt-1">
            &ldquo;No team. Just you, your laptop, and every AI tool we can give you.&rdquo;
          </p>
          <p className="slack-line mt-3 font-bold">
            &ldquo;Don&apos;t let me down.&rdquo;
          </p>
        </div>

        <span className="absolute bottom-0 right-2 font-display text-[52px] text-zred opacity-10 leading-none">
          &rdquo;
        </span>
      </motion.div>

      {/* BOTTOM INFO BAR */}
      <div className="mx-4 mt-3 bg-white border border-zborder rounded-[14px] px-4 py-3 flex justify-between items-center shadow-sm select-none">
        <div className="flex items-center gap-1.5 text-zred">
          <Shield className="w-5 h-5 fill-zred/10" />
          <span className="font-display font-bold text-[18px] leading-none">
            RP: {currentRP}
          </span>
        </div>
        <span className="text-[13px] text-zgray font-medium font-body leading-none">
          Mission accepted?
        </span>
      </div>

      {/* TWO BUTTONS */}
      <motion.div
        {...slideUp(0.5)}
        className="mx-4 mt-3 flex gap-3 z-20 relative"
      >
        <button
          onClick={handleAccept}
          className="flex-1 h-[52px] bg-zred text-white font-semibold rounded-[14px] flex items-center justify-center gap-2 hover:bg-[#E02500] active:scale-95 transition-all shadow-sm focus:outline-none"
        >
          <CheckCircle className="w-[18px] h-[18px]" />
          <span>Yes, I&apos;m in</span>
        </button>
        <button
          onClick={() => setShowBottomSheet(true)}
          className="flex-1 h-[52px] bg-white border-[1.5px] border-zdark text-zdark font-semibold rounded-[14px] flex items-center justify-center gap-2 hover:bg-zred-light active:scale-95 transition-all shadow-sm focus:outline-none"
        >
          <Clock className="w-[18px] h-[18px]" />
          <span>I need a minute</span>
        </button>
      </motion.div>

      {/* TRANSCRIPT MODAL */}
      <AnimatePresence>
        {showTranscript && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            {/* Modal Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTranscript(false)}
              className="absolute inset-0 bg-black bg-opacity-80"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="w-full max-w-[430px] bg-white rounded-t-[24px] p-6 pb-8 relative overflow-y-auto max-h-[80vh] flex flex-col shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowTranscript(false)}
                className="absolute top-4 right-4 text-zgray hover:text-zdark focus:outline-none p-1"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <h2 className="font-display font-black text-[20px] text-zred uppercase tracking-wider border-b border-zborder pb-3 pr-8">
                VIDEO TRANSCRIPT
              </h2>

              {/* Transcript Text Body */}
              <div className="font-body text-[15px] text-zdark leading-[1.8] mt-4 space-y-4 pr-1">
                <p>&ldquo;Hey. Welcome to Zomato.&rdquo;</p>
                <p>&ldquo;Normally I don&apos;t do onboarding videos &mdash; but today is not a normal day.&rdquo;</p>
                <p>&ldquo;You&apos;ve seen the news. Toing launched this morning. 8-minute delivery.&rdquo;</p>
                <p>&ldquo;We&apos;ve been working on our answer for 6 months &mdash; but the team is stretched thin.&rdquo;</p>
                <p>&ldquo;Your manager Nidhi told me about you. She said you&apos;re the kind of person who figures things out.&rdquo;</p>
                <p>&ldquo;I&apos;m giving you one project. Build <strong className="text-zred font-extrabold">ZOING</strong> &mdash; our answer to Toing.&rdquo;</p>
                <p className="text-zred font-bold">&ldquo;You have 7 days.&rdquo;</p>
                <p>&ldquo;No team. Just you, your laptop, and every AI tool we can give you.&rdquo;</p>
                <p className="font-bold">&ldquo;Don&apos;t let me down.&rdquo;</p>
              </div>

              {/* Close Bottom Button */}
              <div className="mt-6 pt-4 border-t border-zborder">
                <CTAButton
                  label="Done Reading"
                  onClick={() => setShowTranscript(false)}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* WARNING BOTTOM SHEET */}
      <AnimatePresence>
        {showBottomSheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBottomSheet(false)}
              className="absolute inset-0 bg-black bg-opacity-65"
            />

            {/* Warning card sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 24, stiffness: 200 }}
              className="w-full max-w-[430px] bg-white rounded-t-[20px] p-6 pb-8 shadow-2xl flex flex-col items-center text-center space-y-5 z-10"
            >
              <div className="w-12 h-12 bg-zred-light rounded-full flex items-center justify-center text-zred">
                <Clock className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h3 className="font-body font-bold text-[18px] text-zdark">
                  Time is ticking!
                </h3>
                <p className="font-body text-[14px] text-zgray font-medium leading-relaxed px-4">
                  Take your time. Toing won&apos;t. 😅
                </p>
              </div>
              <div className="w-full pt-2">
                <CTAButton
                  label="Okay, I get it"
                  onClick={() => setShowBottomSheet(false)}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
