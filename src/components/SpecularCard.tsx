"use client";

import React, { useRef } from "react";

interface SpecularCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export function SpecularCard({
  children,
  className = "",
  innerClassName = "",
}: SpecularCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--mouse-x", "-500px");
    cardRef.current.style.setProperty("--mouse-y", "-500px");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative p-[1px] rounded-3xl overflow-hidden transition-all duration-300 group ${className}`}
      style={{
        background: `radial-gradient(600px circle at var(--mouse-x, -500px) var(--mouse-y, -500px), rgba(239, 68, 68, 0.5), rgba(255, 255, 255, 0.08) 40%, rgba(255, 255, 255, 0.02) 80%)`,
      }}
    >
      <div
        className={`h-full w-full bg-[#0a0a0a]/90 backdrop-blur-xl rounded-[calc(1.5rem-1px)] p-6 sm:p-8 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

export default SpecularCard;
