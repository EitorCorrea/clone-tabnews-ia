"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function WelcomeConfetti() {
  const [viewport, setViewport] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    function updateViewport() {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    }

    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, [finished]);

  if (!viewport || finished) {
    return null;
  }

  return (
    <Confetti
      {...viewport}
      aria-hidden="true"
      recycle={false}
      numberOfPieces={120}
      style={{ position: "fixed", pointerEvents: "none" }}
      onConfettiComplete={() => setFinished(true)}
    />
  );
}
