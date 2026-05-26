"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface CTAButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  disabled?: boolean;
}

export default function CTAButton({
  label,
  onClick,
  variant = "primary",
  icon,
  disabled = false,
}: CTAButtonProps) {
  if (variant === "ghost") {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={clsx(
          "w-full py-3 text-center text-zred font-body font-medium text-[14px] hover:underline focus:outline-none transition-colors duration-150",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        {label}
      </button>
    );
  }

  const isPrimary = variant === "primary";

  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "relative w-full h-[52px] rounded-[14px] font-body font-semibold text-[16px] flex items-center justify-center gap-2 transition-colors duration-150 focus:outline-none select-none",
        isPrimary
          ? "bg-zred text-white hover:bg-[#E02500]"
          : "bg-white border-[1.5px] border-zdark text-zdark hover:bg-zred-light",
        disabled && "opacity-50 cursor-not-allowed hover:bg-inherit"
      )}
    >
      {icon && <span className="flex items-center justify-center">{icon}</span>}
      <span>{label}</span>
      {isPrimary && (
        <span className="absolute right-5 flex items-center justify-center text-[18px]">
          &rarr;
        </span>
      )}
    </motion.button>
  );
}
