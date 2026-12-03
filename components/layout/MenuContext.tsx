"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";

interface MenuApi {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  /** The header button, so focus can return to it when the menu closes. */
  triggerRef: RefObject<HTMLButtonElement | null>;
}

const MenuContext = createContext<MenuApi | null>(null);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const toggle = useCallback(() => setOpen((value) => !value), []);
  const api = useMemo(() => ({ open, setOpen, toggle, triggerRef }), [open, toggle]);
  return <MenuContext.Provider value={api}>{children}</MenuContext.Provider>;
}

export function useMenu(): MenuApi {
  const api = useContext(MenuContext);
  if (!api) throw new Error("useMenu must be used inside MenuProvider");
  return api;
}
