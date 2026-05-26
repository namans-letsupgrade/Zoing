"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/store";

// Interval in ms (45 seconds)
const TOING_INTERVAL = 45_000;

export default function ToingTicker() {
  const tickToing = useGame((state) => state.tickToing);
  const toingDownloads = useGame((state) => state.toingDownloads);
  const [showBadge, setShowBadge] = useState(false);
  const [increment, setIncrement] = useState(0);
  const prevDownloadsRef = useRef(toingDownloads);
  const badgeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const before = prevDownloadsRef.current;
      tickToing();
      // Calculate increment after next render
      setTimeout(() => {
        const after = useGame.getState().toingDownloads;
        const delta = after - before;
        prevDownloadsRef.current = after;
        setIncrement(delta);
        setShowBadge(true);
        if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
        badgeTimerRef.current = setTimeout(() => setShowBadge(false), 3000);
      }, 50);
    }, TOING_INTERVAL);

    return () => {
      clearInterval(interval);
      if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
    };
  }, [tickToing]);

  return (
    <AnimatePresence>
      {showBadge && (
        <motion.div
          key="toing-badge"
          initial={{ opacity: 0, scale: 0.7, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -8 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          className="fixed top-[72px] right-3 z-50"
        >
          <div className="bg-zred text-white rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-lg shadow-zred/30">
            <span className="font-body font-black text-[11px] uppercase tracking-wider leading-none">
              TOING
            </span>
            <span className="font-display font-black text-[14px] leading-none">
              +{increment.toLocaleString()}
            </span>
            <span className="font-body text-[10px] text-white/70 leading-none">
              downloads
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
