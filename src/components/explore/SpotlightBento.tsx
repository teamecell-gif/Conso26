"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Music, TrendingUp, Gauge, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import SpecularCard from "@/components/SpecularCard";

export default function SpotlightBento() {
  const [isPlayingHook, setIsPlayingHook] = useState(false);

  return (
    <section id="spotlight" className="relative py-20 bg-[#050505] text-white overflow-hidden">
      {/* Ambient background mesh lighting */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#FF2E2E]/10 rounded-full blur-[140px] pointer-events-none animate-mesh" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[160px] pointer-events-none animate-mesh-reverse" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Editorial Sub-Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#FF2E2E]/30 bg-[#FF2E2E]/10 text-[#FF2E2E] text-xs font-mono uppercase tracking-[0.25em] mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Flagship Marquee Attractions
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold uppercase tracking-tight text-white">
              Spotlight <span className="text-[#FF2E2E]">Bento</span>
            </h2>
          </div>
          <p className="text-neutral-400 text-xs sm:text-sm font-sans max-w-md leading-relaxed">
            Three monumental festival arenas converging cultural stardom, non-dilutive capital, and cutting-edge motorsport engineering.
          </p>
        </div>

        {/* Responsive Bento Grid: 1 col on mobile, 2 cols on md, 3 cols on lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: ConsoNite (Spans 2 cols on desktop) */}
          <SpecularCard className="lg:col-span-2 group min-h-[420px]" innerClassName="p-0 overflow-hidden relative flex flex-col justify-between">
            {/* Background Concert Image with Cinematic Grading */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/extracted_photos/page_16_img_01_xref640_upscaled_1800x1200.jpg"
                alt="ConsoNite Stage Crowd & Pyrotechnics"
                fill
                className="object-cover object-center opacity-40 group-hover:scale-105 group-hover:opacity-50 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#0a0a0a]/40 to-transparent z-10" />
            </div>

            {/* Stage Lighting Glow Overlay */}
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#FF2E2E]/25 rounded-full blur-[100px] pointer-events-none group-hover:bg-[#FF2E2E]/35 transition-colors duration-500" />

            {/* Top Bar with Venue & Artist Badges */}
            <div className="relative z-20 p-6 sm:p-8 flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FF2E2E] text-black font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(255,46,46,0.5)]">
                  FLAGSHIP CONCERT
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white font-mono text-xs uppercase tracking-wider border border-white/15">
                  07 FEB &bull; OPEN AIR THEATRE
                </span>
              </div>

              {/* Interactive Audio Hook Button */}
              <button
                onClick={() => setIsPlayingHook(!isPlayingHook)}
                className="px-3 py-1.5 rounded-full bg-black/60 border border-white/20 hover:border-[#FF2E2E] text-white text-xs font-mono flex items-center gap-2 backdrop-blur-md transition-colors"
                title="Toggle Acoustic Hook Preview"
              >
                {isPlayingHook ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#FF2E2E] animate-pulse" />
                    <span className="text-[#FF2E2E]">Hook Active</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Audio Preview</span>
                  </>
                )}
              </button>
            </div>

            {/* Bottom Content Area */}
            <div className="relative z-20 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#FF2E2E] tracking-widest mb-2">
                <Music className="w-3.5 h-3.5" />
                <span>Star Headliner &bull; Bollywood Sensation</span>
              </div>

              <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold uppercase tracking-tight text-white mb-2">
                ConsoNite <span className="text-neutral-400 font-light text-2xl sm:text-3xl">feat. Asees Kaur</span>
              </h3>

              <p className="text-neutral-300 text-sm max-w-xl font-sans leading-relaxed mb-6">
                Central India&apos;s grandest musical celebration at the VNIT Open Air Theatre with high-energy pyrotechnics, live acoustic orchestration, and 15,000+ attendees.
              </p>

              {/* Waveform Bar Graphic */}
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-1.5 h-6">
                  {[24, 48, 16, 64, 32, 80, 40, 96, 50, 72, 30, 85, 45, 60, 20, 75, 35, 90].map((h, i) => (
                    <span
                      key={i}
                      className="w-1 bg-[#FF2E2E] rounded-full transition-all duration-300"
                      style={{
                        height: isPlayingHook ? `${Math.max(15, (h * ((i % 3) + 1)) % 100)}%` : `${h * 0.3}%`,
                        opacity: isPlayingHook ? 0.9 : 0.4,
                      }}
                    />
                  ))}
                </div>

                <Link
                  href="#icons"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#FF2E2E] hover:text-white transition-colors group/link"
                >
                  <span>Explore Headliners</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </SpecularCard>

          {/* Card 2: Shark Tank Conso (Spans 1 col on desktop) */}
          <SpecularCard className="group min-h-[420px]" innerClassName="p-0 overflow-hidden relative flex flex-col justify-between">
            {/* Background Graphic */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/summit-archive/pitch-arena.webp"
                alt="A participant presenting at Shark Tank Conso"
                fill
                className="object-cover object-center opacity-30 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-10" />
            </div>

            {/* Top Badge */}
            <div className="relative z-20 p-6 sm:p-8 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono text-xs uppercase tracking-wider border border-amber-500/30">
                VENTURE SYNDICATE
              </span>
              <span className="text-xl font-display font-black text-amber-400">₹10L+</span>
            </div>

            {/* Bottom Content */}
            <div className="relative z-20 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-400 tracking-widest mb-2">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Live Term Sheet Arena</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-white mb-2">
                Shark Tank <span className="text-[#FF2E2E]">Conso</span>
              </h3>

              <p className="text-neutral-300 text-xs sm:text-sm font-sans leading-relaxed mb-5">
                Over ₹10 Lakhs in non-dilutive seed grants, on-the-spot angel term sheet pitching, and 28+ leading investor syndicates evaluating early-stage disruptors.
              </p>

              <div className="space-y-2 pt-4 border-t border-white/10 text-xs font-mono text-neutral-400">
                <div className="flex items-center justify-between">
                  <span>GRANT POOL</span>
                  <span className="text-white font-bold">₹10,00,000+ Non-Dilutive</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>INVESTORS</span>
                  <span className="text-white font-bold">28+ Angels &amp; VCs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>FORMAT</span>
                  <span className="text-white font-bold">Closed-Door Term Sheets</span>
                </div>
              </div>
            </div>
          </SpecularCard>

          {/* Card 3: Auto Expo (Full-width row on md/lg or single card) */}
          <SpecularCard className="lg:col-span-3 group" innerClassName="p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Background Graphic */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/summit-archive/auto-expo-grille.webp"
                alt="Front grille of a car on display at Auto Expo"
                fill
                className="object-cover object-center opacity-25 group-hover:scale-105 group-hover:opacity-35 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/85 to-[#0a0a0a]/70 z-10" />
            </div>

            {/* Left Content */}
            <div className="relative z-20 max-w-2xl text-left">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#FF2E2E]/20 text-[#FF2E2E] font-mono text-xs uppercase tracking-wider border border-[#FF2E2E]/30">
                  HIGH OCTANE SHOWCASE
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-neutral-300 font-mono text-xs uppercase tracking-wider">
                  CENTRAL LAWNS &bull; VNIT
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight text-white mb-2">
                Auto Expo <span className="text-[#FF2E2E]">2027</span>
              </h3>

              <p className="text-neutral-300 text-xs sm:text-sm font-sans leading-relaxed">
                Supercars, superbikes, and cutting-edge motorsport engineering displayed across the Central Lawns with live engine rev demonstrations and telemetry masterclasses.
              </p>
            </div>

            {/* Right Tachometer / Rev Counter Graphic */}
            <div className="relative z-20 flex flex-col items-center justify-center p-4 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md min-w-[220px]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF2E2E] uppercase tracking-widest mb-2">
                <Gauge className="w-4 h-4" />
                <span>Rev Counter</span>
              </div>

              {/* Gauge Graphic */}
              <div className="relative w-28 h-16 flex items-end justify-center overflow-hidden mb-1">
                <div className="w-24 h-24 rounded-full border-4 border-dashed border-neutral-700 border-t-[#FF2E2E] border-r-[#FF2E2E] rotate-[45deg]" />
                <span className="absolute bottom-0 text-xl font-mono font-black text-white">8,500</span>
              </div>
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">RPM &bull; REDLINE</span>
            </div>
          </SpecularCard>
        </div>
      </div>
    </section>
  );
}
