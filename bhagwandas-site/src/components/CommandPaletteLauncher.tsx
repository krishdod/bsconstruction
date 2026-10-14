"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { requestCommandPalette } from "./ThemeLanguageControls";
import { CLOSE_OVERLAYS } from "./inquiry-events";

const CommandPalette = dynamic(() => import("./CommandPalette"));

export default function CommandPaletteLauncher() {
  const [requested, setRequested] = useState(false);
  const [requestId, setRequestId] = useState(0);
  const pending = useRef(false);
  const opening = useRef(false);
  const sequence = useRef(0);

  useEffect(() => {
    const prepare = () => { pending.current = true; };
    const ready = () => {
      if (!pending.current) return;
      pending.current = false;
      opening.current = true;
      setRequested(true);
      setRequestId(++sequence.current);
    };
    const cancel = () => { pending.current = false; opening.current = false; setRequestId(0); };
    const opened = () => { opening.current = false; };
    const shortcut = (event: KeyboardEvent) => {
      if (event.isComposing) return;
      if (event.key === "Escape") { cancel(); return; }
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      if (pending.current || opening.current || document.querySelector<HTMLDialogElement>("#site-command-palette")?.open) {
        cancel();
        window.dispatchEvent(new Event("experience:palette-close"));
      } else requestCommandPalette();
    };
    document.addEventListener("keydown", shortcut);
    window.addEventListener("experience:palette-request", prepare);
    window.addEventListener("experience:palette-ready", ready);
    window.addEventListener("experience:palette-opened", opened);
    window.addEventListener(CLOSE_OVERLAYS, cancel);
    window.addEventListener("experience:navigation-start", cancel);
    return () => {
      document.removeEventListener("keydown", shortcut);
      window.removeEventListener("experience:palette-request", prepare);
      window.removeEventListener("experience:palette-ready", ready);
      window.removeEventListener("experience:palette-opened", opened);
      window.removeEventListener(CLOSE_OVERLAYS, cancel);
      window.removeEventListener("experience:navigation-start", cancel);
    };
  }, []);

  return requested ? <CommandPalette requestId={requestId} /> : null;
}
