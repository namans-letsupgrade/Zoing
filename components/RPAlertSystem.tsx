"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

export default function RPAlertSystem() {
  const currentRP = useGame((state) => state.currentRP);
  const router = useRouter();
  const redirectedRef = useRef(false);

  // Auto-redirect to rejected ending when RP hits 0
  useEffect(() => {
    if (currentRP <= 0 && !redirectedRef.current) {
      redirectedRef.current = true;
      setTimeout(() => {
        screenTransition(() => router.push("/ending/rejected"));
      }, 800);
    }
    if (currentRP > 0) {
      redirectedRef.current = false;
    }
  }, [currentRP, router]);

  const isProbation = currentRP < 300 && currentRP > 0;
  const isOnWatch = currentRP >= 300 && currentRP < 500;

  return (
    <>
      {/* Probation: persistent red banner pinned below header */}
      <AnimatePresence>
        {isProbation && (
          <motion.div
            key="probation-banner"
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed top-[64px] left-0 right-0 z-40 max-w-[430px] mx-auto"
          >
            <div className="bg-zred text-white px-4 py-2.5 flex items-center gap-2 shadow-lg">
              <span className="text-[18px] leading-none">🚨</span>
              <span className="font-body font-bold text-[13px] leading-tight">
                Probation! Ms. Nidhi will call if this continues.
              </span>
              <span className="ml-auto font-display font-black text-[15px] tabular-nums shrink-0">
                {currentRP} RP
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* On Watch: sliding toast from bottom */}
      <AnimatePresence>
        {isOnWatch && (
          <motion.div
            key="watch-toast"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 28, delay: 0.3 }}
            className="fixed bottom-24 left-4 right-4 z-40 max-w-[398px] mx-auto"
          >
            <div className="bg-[#1A1A1A] text-white rounded-[14px] px-4 py-3 flex items-center gap-3 shadow-xl">
              <span className="text-[20px] leading-none shrink-0">⚠️</span>
              <div className="flex flex-col">
                <span className="font-body font-bold text-[13px] leading-tight">
                  You&apos;re On Watch.
                </span>
                <span className="font-body font-medium text-[12px] text-white/70 leading-tight mt-0.5">
                  Priya is watching your RP.
                </span>
              </div>
              <span className="ml-auto font-display font-black text-[16px] text-zyellow tabular-nums shrink-0">
                {currentRP} RP
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
