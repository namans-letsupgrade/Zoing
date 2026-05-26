"use client";

import React from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

// Lazy-load so it only hydrates when needed
const ToingTicker = dynamic(() => import("./ToingTicker"), { ssr: false });

/**
 * Mounts the Toing ticker only on /level/* pages.
 * Lives in RootLayout — no need to touch individual page files.
 */
export default function ToingProvider() {
  const pathname = usePathname();
  const isLevelPage = pathname?.startsWith("/level/");
  if (!isLevelPage) return null;
  return <ToingTicker />;
}
