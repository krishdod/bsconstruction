"use client";

import type { ReactNode } from "react";
import { useSiteSettings } from "./SiteSettings";
import styles from "./Localized.module.css";

/** English is prerendered; switching language replaces the visible copy only. */
export default function Localized({ en, hi }: { en: ReactNode; hi?: ReactNode }) {
  const { language } = useSiteSettings();
  const hindi = language === "hi" && hi !== undefined;
  return <span className={styles.text} lang={hindi ? "hi" : "en"}>{hindi ? hi : en}</span>;
}
