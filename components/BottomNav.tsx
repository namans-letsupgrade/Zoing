"use client";

import React from "react";
import Link from "next/link";
import { Home, Flag, Shield, MessageCircle, User } from "lucide-react";
import { useGame } from "@/lib/store";
import clsx from "clsx";

interface BottomNavProps {
  active: "home" | "levels" | "rp" | "messages" | "profile";
}

export default function BottomNav({ active }: BottomNavProps) {
  const currentLevel = useGame((state) => state.currentLevel);

  // Map the navigation items to their paths
  const navItems = [
    {
      id: "home" as const,
      label: "Home",
      icon: Home,
      href: "/intro",
    },
    {
      id: "levels" as const,
      label: "Levels",
      icon: Flag,
      href: `/level/${currentLevel}/brief`,
    },
    {
      id: "rp" as const,
      label: "RP",
      icon: Shield,
      href: "/intro/rp",
      isCenter: true,
    },
    {
      id: "messages" as const,
      label: "Messages",
      icon: MessageCircle,
      href: "/onboarding/welcome",
    },
    {
      id: "profile" as const,
      label: "Profile",
      icon: User,
      href: "/ending/ppo", // Linked to ending page as placeholder
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto h-[64px] bg-white border-t border-[#EEEEEE] flex items-center justify-around z-50 select-none shadow-[0_-2px_10px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => {
        const isActive = active === item.id;
        const Icon = item.icon;

        if (item.isCenter) {
          return (
            <Link
              key={item.id}
              href={item.href}
              className="flex flex-col items-center justify-end h-full pb-1 relative z-10 w-16"
            >
              {/* Elevated Floating Button */}
              <div
                className={clsx(
                  "absolute bottom-[22px] w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-transform duration-150 active:scale-95",
                  isActive ? "bg-zred" : "bg-zred"
                )}
              >
                <Icon className="w-5.5 h-5.5 text-white" />
              </div>
              <span
                className={clsx(
                  "font-body text-[10px] transition-colors duration-150 leading-none mt-2",
                  isActive ? "text-zred font-semibold" : "text-zmuted"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        }

        return (
          <Link
            key={item.id}
            href={item.href}
            className="flex flex-col items-center justify-center flex-1 h-full gap-0.5"
          >
            <Icon
              className={clsx(
                "w-[22px] h-[22px] transition-colors duration-150",
                isActive ? "text-zred" : "text-zmuted"
              )}
            />
            <span
              className={clsx(
                "font-body text-[10px] transition-colors duration-150",
                isActive ? "text-zred font-semibold" : "text-zmuted"
              )}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
