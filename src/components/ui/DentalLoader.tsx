"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CLINIC } from "@/data/clinic";

/**
 * Creative teeth entry loader using the clinic's real extracted tooth logo mark:
 * Plays smoothly on every fresh site visit / full reload, while keeping
 * Next.js client-side route transitions instant.
 */
export function DentalLoader() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "hidden">("visible");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("hidden");
      return;
    }

    const exitTimer = window.setTimeout(() => setPhase("exiting"), 1350);
    const hideTimer = window.setTimeout(() => setPhase("hidden"), 1800);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className={`dental-loader-overlay ${
        phase === "exiting" ? "dental-loader-exit" : ""
      }`}
    >
      <div className="flex flex-col items-center">
        {/* Creative glowing enamel medallion with orbiting sparkles & shine sweep */}
        <div className="relative flex h-32 w-32 items-center justify-center">
          <span className="dental-loader-ring" />
          <span className="dental-loader-ring dental-loader-ring-delay" />

          {/* Orbiting dental sparkle dots */}
          <span className="dental-loader-orbit">
            <span className="dental-spark-dot" />
          </span>

          {/* Crisp white enamel badge housing the real Sahasra tooth mark */}
          <div className="dental-loader-badge relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_48px_-10px_rgba(53,194,240,0.45)]">
            <Image
              src="/images/sahasra-tooth-mark.png"
              alt=""
              width={66}
              height={66}
              priority
              className="dental-tooth-bob relative z-10 h-16 w-16 object-contain"
            />
            {/* Diagonal clean-shine sweep */}
            <span className="dental-shine-sweep" />
          </div>

          {/* Twinkling sparkle star accents */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="dental-twinkle-1 absolute -right-1 top-1 h-5 w-5 text-cyan-300"
          >
            <path
              d="M12 2L14 9.5L21.5 11.5L14 13.5L12 21L10 13.5L2.5 11.5L10 9.5L12 2Z"
              fill="currentColor"
            />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="dental-twinkle-2 absolute -left-2 bottom-3 h-4 w-4 text-sky-200"
          >
            <path
              d="M12 2L14 9.5L21.5 11.5L14 13.5L12 21L10 13.5L2.5 11.5L10 9.5L12 2Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <p className="font-display dental-loader-text mt-5 text-2xl font-extrabold tracking-[-0.025em] text-white">
          Sahasra
        </p>
        <p className="dental-loader-text mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
          {CLINIC.category}
        </p>

        {/* Smooth enamel gleam progress bar */}
        <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-white/15">
          <div className="dental-loader-progress h-full rounded-full bg-gradient-to-r from-cyan-400 via-white to-cyan-300" />
        </div>
      </div>
    </div>
  );
}
