"use client";

import React from "react";
import CharacterAvatar, { CharacterType } from "./CharacterAvatar";

interface LinkedInNotificationProps {
  character: string; // E.g. "deepinder", "nidhi", "Deepinder Goyal"
  role: string;
  content: string;
  time: string;
}

const resolveCharacterKey = (name: string): CharacterType => {
  const normalized = name.toLowerCase();
  if (normalized.includes("deepinder")) return "deepinder";
  if (normalized.includes("nidhi")) return "nidhi";
  if (normalized.includes("ankit")) return "ankit";
  if (normalized.includes("priya")) return "priya";
  if (normalized.includes("sanjeev")) return "sanjeev";
  if (normalized.includes("rohan")) return "rohan";
  return "rohan";
};

const CHARACTER_DISPLAY_NAMES: Record<CharacterType, string> = {
  deepinder: "Deepinder Goyal",
  nidhi: "Nidhi Sharma",
  ankit: "Ankit Bhati",
  priya: "Priya Kapoor",
  sanjeev: "Sanjeev Malhotra",
  rohan: "Rohan Taneja",
};

export default function LinkedInNotification({
  character,
  role,
  content,
  time,
}: LinkedInNotificationProps) {
  const key = resolveCharacterKey(character);
  const displayName = CHARACTER_DISPLAY_NAMES[key] || character;

  return (
    <div className="bg-[#EEF3FF] border border-[#D0DDFF] rounded-[14px] p-4 mx-4 flex flex-col select-none">
      {/* Header Row */}
      <div className="flex items-center gap-2">
        {/* LinkedIn Logo using CSS */}
        <div className="w-6 h-6 bg-zblue text-white font-body font-black text-[13px] rounded-[4px] flex items-center justify-center shrink-0">
          in
        </div>
        <span className="font-body font-bold text-[11px] text-zblue tracking-wider uppercase">
          LINKEDIN NOTIFICATION
        </span>
        <span className="font-body text-[13px] text-zmuted ml-auto shrink-0">
          {time}
        </span>
      </div>

      {/* Character / Post Row */}
      <div className="mt-3 flex gap-3 items-start">
        <CharacterAvatar character={key} size={40} />
        <div className="flex-1">
          <div className="font-body font-semibold text-[14px] text-zdark leading-none">
            {displayName} <span className="font-normal text-zgray">posted:</span>
          </div>
          <div className="font-body text-[12px] text-zmuted mt-1 leading-none">
            {role}
          </div>
          <div className="font-body text-[14px] text-zdark leading-[1.7] mt-2 italic">
            &ldquo;{content}&rdquo;
          </div>
        </div>
      </div>
    </div>
  );
}
