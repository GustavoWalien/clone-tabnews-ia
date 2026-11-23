"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToResize(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function subscribeToReducedMotion(callback) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

export default function Confetti() {
  const [done, setDone] = useState(false);

  const width = useSyncExternalStore(
    subscribeToResize,
    () => window.innerWidth,
    () => null,
  );
  const height = useSyncExternalStore(
    subscribeToResize,
    () => window.innerHeight,
    () => null,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => true,
  );

  if (done || prefersReducedMotion || width === null || height === null) {
    return null;
  }

  return (
    <ReactConfetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
