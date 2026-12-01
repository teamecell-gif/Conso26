"use client";

import React from "react";

interface EditorialHeaderProps {
  sectionIndex: string; // e.g. "01"
  sectionTag: string;   // e.g. "ABOUT"
  primaryTitle: string; // e.g. "About"
  secondaryTitle: string; // e.g. "Consortium"
  description: string;
  className?: string;
}

export default function EditorialHeader({
  sectionIndex,
  sectionTag,
  primaryTitle,
  secondaryTitle,
  description,
  className = "",
}: EditorialHeaderProps) {
  return (
    <div className={`relative mb-16 pb-6 border-b border-white/[0.08] ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="relative">
          {/* Outlined Watermark Number */}
          <span
            className="text-[clamp(3.5rem,8vw,6rem)] font-display font-extrabold tracking-tighter text-transparent select-none leading-none absolute -top-8 -left-4 pointer-events-none opacity-15 [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]"
            aria-hidden="true"
          >
            {sectionIndex}
          </span>
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#FF2E2E] uppercase mb-2">
              <span>[ {sectionIndex} / {sectionTag} ]</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black uppercase tracking-tight text-white break-words">
              {primaryTitle}{" "}
              <span className="text-neutral-500 font-light font-sans text-xl sm:text-2xl ml-2">
                / {secondaryTitle}
              </span>
            </h2>
          </div>
        </div>
        <p className="max-w-md text-neutral-400 text-xs sm:text-sm font-sans leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
