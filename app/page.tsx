"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, User } from "lucide-react";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function Home() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);
  const setPlayerName = useGame((state) => state.setPlayerName);
  const [name, setName] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // If name already set, go straight to intro
  useEffect(() => {
    if (mounted && playerName) {
      router.replace("/intro");
    }
  }, [mounted, playerName, router]);

  if (!mounted || playerName) return null;

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setPlayerName(trimmed);
    screenTransition(() => router.push("/intro"));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="relative min-h-screen bg-zred flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.07) 0%, transparent 70%)"
      }} />

      {/* Decorative dots */}
      <div className="absolute top-16 left-6 w-2 h-2 rounded-full bg-white/20" />
      <div className="absolute top-24 right-10 w-1 h-1 rounded-full bg-white/30" />
      <div className="absolute bottom-32 left-8 w-1.5 h-1.5 rounded-full bg-white/20" />
      <div className="absolute bottom-20 right-6 w-2.5 h-2.5 rounded-full bg-white/10" />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[360px] flex flex-col items-center"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center mb-2"
        >
          <span className="font-display font-black text-[72px] text-white tracking-tight leading-none">
            ZOING
          </span>
          <span className="font-body font-medium text-[14px] text-white/60 mt-[-4px] tracking-wide">
            by zomato
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="font-body font-medium text-[15px] text-white/70 text-center mt-4 mb-8 leading-relaxed"
        >
          Survive 7 days as a Zomato intern.{"\n"}
          Build. Ship. Don&apos;t get fired.
        </motion.p>

        {/* Name input card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="w-full bg-white rounded-[20px] p-6 shadow-2xl"
        >
          <p className="font-body font-bold text-[11px] text-zgray uppercase tracking-widest mb-3">
            What&apos;s your name, Agent?
          </p>

          <div className="relative flex items-center">
            <User className="absolute left-3.5 w-4 h-4 text-zmuted pointer-events-none" />
            <input
              id="player-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter your name..."
              maxLength={30}
              autoFocus
              className="w-full pl-10 pr-4 py-3.5 bg-zred-bg border-2 border-zborder rounded-[12px] font-body font-semibold text-[16px] text-zdark placeholder-zmuted focus:outline-none focus:border-zred transition-all"
            />
          </div>

          <motion.button
            id="begin-mission-btn"
            onClick={handleSubmit}
            disabled={!name.trim()}
            whileTap={{ scale: 0.97 }}
            className="w-full mt-4 h-[52px] bg-zred rounded-[14px] flex items-center justify-center gap-2 font-display font-black text-[20px] text-white tracking-wide uppercase disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
          >
            Begin Mission
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Fine print */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.7 }}
          className="font-body text-[11px] text-white/50 text-center mt-6"
        >
          500 RP starting balance • 7 days • 1 chance
        </motion.p>
      </motion.div>
    </div>
  );
}
