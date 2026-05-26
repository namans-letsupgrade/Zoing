"use client";

import React, { ReactNode } from "react";
import CharacterAvatar, { CharacterType } from "./CharacterAvatar";

interface SlackMessageProps {
  character: CharacterType;
  time: string;
  children: ReactNode;
  reactions?: string[];
  role?: string; // Optional custom role override
}

const CHARACTER_INFO: Record<CharacterType, { name: string; role: string }> = {
  deepinder: { name: "Deepinder Goyal", role: "Founder & CEO, Zomato" },
  nidhi: { name: "Nidhi Sharma", role: "Head of Product" },
  ankit: { name: "Ankit Bhati", role: "VP of Growth" },
  priya: { name: "Priya Kapoor", role: "Engineering Lead" },
  sanjeev: { name: "Sanjeev Malhotra", role: "Head of Design" },
  rohan: { name: "Rohan Taneja", role: "Product Manager" },
};

export default function SlackMessage({
  character,
  time,
  children,
  reactions,
  role,
}: SlackMessageProps) {
  const info = CHARACTER_INFO[character] || { name: "Unknown", role: "Team Member" };
  const displayRole = role || info.role;

  return (
    <div className="w-full bg-[#F8F7FF] border border-[#E8E5FF] rounded-[16px] p-4 flex flex-col select-none">
      {/* Header Row */}
      <div className="flex items-center gap-3">
        <CharacterAvatar character={character} size={40} />
        <div className="flex flex-col">
          <span className="font-body font-bold text-[16px] text-zdark leading-tight">
            {info.name}
          </span>
          <span className="font-body text-[12px] text-zgray leading-tight mt-0.5">
            {displayRole}
          </span>
        </div>
        <span className="font-body text-[13px] text-zmuted ml-auto shrink-0">
          {time}
        </span>
      </div>

      {/* Message Body */}
      <div className="mt-3 font-body text-[15px] text-zdark leading-[1.9] whitespace-pre-line">
        {children}
      </div>

      {/* Reactions Section */}
      {reactions && reactions.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {reactions.map((reaction, index) => (
            <button
              key={index}
              className="bg-white border border-[#EEEEEE] hover:border-zgray hover:bg-zborder rounded-full px-3 py-1 text-[13px] transition-all cursor-pointer flex items-center justify-center select-none focus:outline-none"
            >
              {reaction}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
