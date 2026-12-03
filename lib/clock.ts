"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const schedule = () => {
    timer = setTimeout(() => {
      callback();
      schedule();
    }, 60_000 - (Date.now() % 60_000) + 50);
  };
  schedule();
  return () => clearTimeout(timer);
}

const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => null;

/** The current minute (as a Date), updating every minute. Null on the server and before hydration. */
export function useMinute(): Date | null {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);
  return minute === null ? null : new Date(minute * 60_000);
}
