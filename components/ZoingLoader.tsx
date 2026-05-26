"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ZoingLoaderProps {
  isLoading: boolean;
  message?: string;
}

export default function ZoingLoader({ isLoading, message = "Working on it..." }: ZoingLoaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="zoing-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm"
          style={{ maxWidth: "430px", margin: "0 auto" }}
        >
          {/* Spinning ZOING logo */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="relative w-16 h-16 flex items-center justify-center"
          >
            {/* Outer ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-[3px] border-zred/20"
            />
            <motion.div
              className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-zred"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* Logo text beneath */}
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="font-display font-black text-[28px] text-zred tracking-tight leading-none mt-4"
          >
            ZOING
          </motion.span>

          <p className="font-body font-medium text-[14px] text-zgray mt-2 leading-none">
            {message}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
