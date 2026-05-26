"use client";

import React, { ReactNode } from "react";
import { Target, Lightbulb, Check } from "lucide-react";
import clsx from "clsx";

interface ObjectiveCardProps {
  title?: string;
  children: ReactNode;
  variant?: "purple" | "blue" | "green";
}

export default function ObjectiveCard({
  title,
  children,
  variant = "purple",
}: ObjectiveCardProps) {
  const styles = {
    purple: {
      card: "bg-[#F0EEFF] border-[#D8D0FF]",
      iconBg: "bg-[#D8D0FF] text-zpurple",
      titleColor: "text-zpurple",
      Icon: Target,
    },
    blue: {
      card: "bg-[#EEF3FF] border-[#C0D4FF]",
      iconBg: "bg-[#C0D4FF] text-zblue",
      titleColor: "text-zblue",
      Icon: Lightbulb,
    },
    green: {
      card: "bg-[#F0FFF4] border-[#B8EAC8]",
      iconBg: "bg-[#B8EAC8] text-zgreen",
      titleColor: "text-zgreen",
      Icon: Check,
    },
  }[variant];

  const { Icon } = styles;

  return (
    <div className={clsx("border rounded-[14px] p-4 flex items-start gap-3 select-none", styles.card)}>
      {/* LEFT: Icon Circle */}
      <div
        className={clsx(
          "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
          styles.iconBg
        )}
      >
        <Icon className="w-5 h-5" />
      </div>

      {/* RIGHT: Text content */}
      <div className="flex-1 flex flex-col justify-center">
        {title && (
          <span className={clsx("font-body font-bold text-[11px] tracking-wider uppercase mb-1", styles.titleColor)}>
            {title}
          </span>
        )}
        <div className="font-body text-[14px] text-zdark leading-[1.7]">
          {children}
        </div>
      </div>
    </div>
  );
}
