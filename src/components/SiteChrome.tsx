"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/*
  The site's header and footer, everywhere but the capsule, LoveSims and the
  REML talk: /capsula is a private place for friends with its own small
  header, /lovesims is a hosted demo with its own, and /reml (the REML talk) is a
  slide deck that owns the whole screen. None is a page of the portfolio.
*/
export default function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  return path.startsWith("/capsula") || path.startsWith("/lovesims") || path.startsWith("/reml")
    ? null : children;
}
