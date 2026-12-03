"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** The build year on the server, corrected to the visitor's year after hydration. */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <>{year}</>;
}
