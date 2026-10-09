"use client";

import { useId, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function PrinciplesMarquee() {
  const [paused, setPaused] = useState(false);
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const trackId = useId();

  return (
    <div className="principles-marquee" role="region" aria-label="Our principles">
      <p className="sr-only">Built on trust. Driven by precision. Shaping tomorrow.</p>
      <div id={trackId} className={`marquee-track${paused || !hydrated ? " is-paused" : ""}`} aria-hidden="true">
        {[0, 1].map((item) => <span key={item}>Built on trust <i>✳</i> Driven by precision <i>✳</i> Shaping tomorrow <i>✳</i></span>)}
      </div>
      {hydrated && (
        <button
          className="marquee-toggle"
          type="button"
          aria-controls={trackId}
          aria-label={paused ? "Play moving text" : "Pause moving text"}
          onClick={() => setPaused((value) => !value)}
        >
          <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
          {paused ? "Play" : "Pause"}
        </button>
      )}
    </div>
  );
}
