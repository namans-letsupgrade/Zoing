"use client";

import React from "react";

export type CharacterType =
  | "deepinder"
  | "nidhi"
  | "ankit"
  | "priya"
  | "sanjeev"
  | "rohan";

interface CharacterAvatarProps {
  character: CharacterType;
  size?: number;
}

const CHARACTER_DATA: Record<
  CharacterType,
  { initials: string; bg: string; border: string; color?: string }
> = {
  deepinder: { initials: "DG", bg: "#FFECEC", border: "#FFD0D0", color: "#FF3008" },
  nidhi: { initials: "NS", bg: "#F5ECF5", border: "#E0D0E0", color: "#5B4FCF" },
  ankit: { initials: "AB", bg: "#FFF8EC", border: "#FFE8C0", color: "#D4900A" },
  priya: { initials: "PK", bg: "#EEF0FF", border: "#D0D8FF", color: "#1A5CB5" },
  sanjeev: { initials: "SM", bg: "#ECF3FF", border: "#C0D4FF", color: "#1A5CB5" },
  rohan: { initials: "RT", bg: "#1A1A1A", border: "#333333", color: "#FFFFFF" },
};

export default function CharacterAvatar({ character, size = 52 }: CharacterAvatarProps) {
  const data = CHARACTER_DATA[character] || { initials: "??", bg: "#EEEEEE", border: "#CCCCCC", color: "#666666" };

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: data.bg,
        border: `1.5px solid ${data.border}`,
        color: data.color || "#1A1A1A",
        fontSize: `${size * 0.4}px`,
      }}
      className="rounded-full flex items-center justify-center font-display font-bold select-none overflow-hidden"
    >
      {data.initials}
    </div>
  );
}
