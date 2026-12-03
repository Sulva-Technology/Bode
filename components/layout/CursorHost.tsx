"use client";

import dynamic from "next/dynamic";
import { useHydrated, useMediaQuery } from "@/lib/hooks";

const Cursor = dynamic(() => import("./Cursor"), { ssr: false });

/** Loads the custom cursor only after hydration, for fine pointers with motion allowed. */
export function CursorHost() {
  const hydrated = useHydrated();
  const fine = useMediaQuery("(pointer: fine)");
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  if (!hydrated || !fine || reduce) return null;
  return <Cursor />;
}
