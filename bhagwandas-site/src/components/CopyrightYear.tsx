"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => null;

export default function CopyrightYear() {
  // Keep prerendered HTML and the first browser render identical.
  const year = useSyncExternalStore<number | null>(
    subscribe,
    getYear,
    getServerYear,
  );

  return <span>{year}</span>;
}
