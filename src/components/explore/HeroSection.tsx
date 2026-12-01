"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Calendar, MapPin, Award, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  tag: string;
  title: string;
  subtitle: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    tag: "Flagship Concert",
    title: "ConsoNite & Cultural Extravaganza",
    subtitle: "Central India's grandest musical celebration featuring Bollywood icon Asees Kaur",
  },
  {
    tag: "Ideas Worth Spreading",
    title: "TEDx VNIT & Keynote Arena",
    subtitle: "Thought leaders, bureaucrats, and transformative innovators sparking change",
  },
  {
    tag: "High Octane Showcase",
    title: "Auto Expo 2027",
    subtitle: "Roaring supercars, superbikes, and cutting-edge motorsport engineering",
  },
  {
    tag: "Venture Conclave",
    title: "Startup Expo & Shark Tank Conso",
    subtitle: "Over ₹10 Lakhs in seed grants, angel pitching, and pan-India incubation",
  },
];

const TICKER_ITEMS = [
  "28+ Investors",
  "500+ Startups",
  "300+ All-Time Mentors & Ecosystem Leaders (300+ Speakers & Mentors)",
  "15,000+ Footfall",
  "₹10 Lakh+ Grants & Prizes",
  "Central India's Largest Management Festival",
  "05 - 07 February 2027",
  "VNIT Nagpur",
];

function Consortium27VectorLockup({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Consortium '27 Bespoke Vector Crest"
    >
      <defs>
        <linearGradient id="crestRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="50%" stopColor="#FF2E2E" />
          <stop offset="100%" stopColor="#990000" />
        </linearGradient>
        <linearGradient id="crestDarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2A0808" />
          <stop offset="100%" stopColor="#0F0303" />
        </linearGradient>
        <linearGradient id="strokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7A7A" />
          <stop offset="60%" stopColor="#FF2E2E" />
          <stop offset="100%" stopColor="#4A0505" />
        </linearGradient>
        <radialGradient id="crestGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF2E2E" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FF2E2E" stopOpacity="0" />
        </radialGradient>
        <filter id="vectorDropShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="16" floodColor="#FF2E2E" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* Atmospheric Radial Glow behind lockup */}
      <circle cx="160" cy="160" r="140" fill="url(#crestGlow)" />

      {/* Outer Technical Calibration Ring with Tick Marks */}
      <circle cx="160" cy="160" r="150" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="160" cy="160" r="138" stroke="rgba(255, 46, 46, 0.3)" strokeWidth="1" />

      {/* Degree ticks at cardinal points */}
      <line x1="160" y1="6" x2="160" y2="16" stroke="#FF2E2E" strokeWidth="2" />
      <line x1="160" y1="304" x2="160" y2="314" stroke="#FF2E2E" strokeWidth="2" />
      <line x1="6" y1="160" x2="16" y2="160" stroke="#FF2E2E" strokeWidth="2" />
      <line x1="304" y1="160" x2="314" y2="160" stroke="#FF2E2E" strokeWidth="2" />

      {/* Outer Hexagonal Shield Matrix */}
      <polygon
        points="160,28 275,94 275,226 160,292 45,226 45,94"
        fill="url(#crestDarkGrad)"
        stroke="url(#strokeGrad)"
        strokeWidth="2.5"
        filter="url(#vectorDropShadow)"
      />

      {/* Inner Inverted Diamond Geometry */}
      <polygon
        points="160,54 245,160 160,266 75,160"
        fill="rgba(255, 46, 46, 0.08)"
        stroke="rgba(255, 46, 46, 0.45)"
        strokeWidth="1.5"
      />

      {/* Angular Tech Facets / Wings */}
      <polygon points="160,70 230,160 160,195" fill="url(#crestRedGrad)" opacity="0.9" />
      <polygon points="160,70 90,160 160,195" fill="#800000" opacity="0.85" />
      <polygon points="160,250 230,160 160,195" fill="#990000" opacity="0.8" />
      <polygon points="160,250 90,160 160,195" fill="url(#crestRedGrad)" opacity="0.95" />

      {/* Central Modernist '27 Vector Wordmark Emblem */}
      <g transform="translate(108, 114)">
        {/* Number 2 */}
        <path
          d="M 12 18 C 12 6, 26 2, 40 2 C 58 2, 70 12, 70 26 C 70 42, 54 58, 22 76 L 72 76 L 72 90 L 10 90 L 10 78 C 36 60, 54 44, 54 28 C 54 18, 46 14, 38 14 C 26 14, 20 20, 18 28 Z"
          fill="#FFFFFF"
        />
        {/* Number 7 */}
        <path
          d="M 68 8 L 126 8 L 126 20 L 98 90 L 82 90 L 108 22 L 68 22 Z"
          fill="url(#crestRedGrad)"
        />
      </g>

      {/* Tech Grid Nodes */}
      <circle cx="160" cy="28" r="4" fill="#FF2E2E" />
      <circle cx="275" cy="94" r="4" fill="#FF2E2E" />
      <circle cx="275" cy="226" r="4" fill="#FF2E2E" />
      <circle cx="160" cy="292" r="4" fill="#FF2E2E" />
      <circle cx="45" cy="226" r="4" fill="#FF2E2E" />
      <circle cx="45" cy="94" r="4" fill="#FF2E2E" />

      {/* Orbiting Tech Labels */}
      <text x="160" y="44" textAnchor="middle" fill="#FF8585" fontSize="7" fontFamily="monospace" letterSpacing="0.25em">
        EDITION XV
      </text>
      <text x="160" y="280" textAnchor="middle" fill="#FF8585" fontSize="7" fontFamily="monospace" letterSpacing="0.25em">
        E-CELL VNIT
      </text>
    </svg>
  );
}

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Auto-advance slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Countdown to 05 Feb 2027
  useEffect(() => {
    const targetDate = new Date("2027-02-05T09:00:00+05:30").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#050505] text-white pt-24">
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        <Image src="/summit-archive/tedx-curtain-call.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
      </div>

      {/* 2. Top Fluid Marquee Ticker (HST2024 Header Ribbon) */}
      <div className="relative z-20 w-full overflow-hidden border-y border-white/10 bg-black/60 backdrop-blur-md py-2.5">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center mx-6 text-xs sm:text-sm font-mono tracking-widest uppercase">
              <span className="text-[#FF2E2E] font-bold mr-2">✦</span>
              <span className="text-white/90 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Main Centerpiece Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 flex flex-col items-center justify-center text-center max-w-5xl">
        {/* Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF2E2E]/40 bg-[#FF2E2E]/10 text-[#FF2E2E] text-xs font-mono uppercase tracking-[0.25em] mb-4 shadow-[0_0_20px_rgba(255,46,46,0.35)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FF2E2E]" />
          E-Cell VNIT Presents &bull; 15th Edition
        </motion.div>

        {/* Bespoke Consortium '27 Vector Crest Lockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 my-2 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[#FF2E2E]/20 rounded-full blur-[90px] animate-pulse pointer-events-none" />
          <div className="relative z-10 w-full h-full p-4 drop-shadow-[0_0_40px_rgba(255,46,46,0.55)]">
            <Consortium27VectorLockup />
          </div>
        </motion.div>

        {/* Title & Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold uppercase tracking-tight text-white mb-3"
        >
          CONSORTIUM <span className="text-[#FF2E2E] drop-shadow-[0_0_25px_rgba(255,46,46,0.6)]">&apos;27</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-neutral-300 font-light max-w-2xl leading-relaxed mb-6"
        >
          Central India&apos;s Largest Entrepreneurship &amp; Management Summit. Where visionaries, investors, and high-growth disruptors converge.
        </motion.p>

        {/* Key Info Strip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 font-mono text-xs sm:text-sm text-neutral-200">
            <Calendar className="w-4 h-4 text-[#FF2E2E]" />
            <span>05 - 07 FEBRUARY 2027</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 font-mono text-xs sm:text-sm text-neutral-200">
            <MapPin className="w-4 h-4 text-[#FF2E2E]" />
            <span>VNIT NAGPUR</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF2E2E]/10 border border-[#FF2E2E]/40 font-mono text-xs sm:text-sm text-[#FF2E2E] font-bold shadow-[0_0_15px_rgba(255,46,46,0.3)]">
            <Award className="w-4 h-4" />
            <span>₹10 LAKH+ GRANTS</span>
          </div>
        </motion.div>

        {/* Feature 19: Mechanical Split-Flap Countdown Ticker & Live Registration Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mb-8 w-full max-w-xl p-5 sm:p-6 rounded-3xl bg-black/60 border border-white/10 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] inline-block text-left"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF2E2E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF2E2E]" />
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-300">
                Summit Matrix Ticker &bull; 05 Feb 2027
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#FF2E2E] font-bold uppercase tracking-wider">
              VNIT Nagpur
            </span>
          </div>

          {/* Mechanical Split-Flap Digit Cards */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-6">
            {/* Days Card */}
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-[4/5] max-w-[100px] bg-gradient-to-b from-[#181818] via-[#101010] to-[#0a0a0a] rounded-xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden group">
                {/* Horizontal Split Flap Slit */}
                <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/80 z-20 shadow-[0_1px_0_rgba(255,255,255,0.07)]" />
                {/* Top Half Shade */}
                <div className="absolute inset-x-0 top-0 h-1/2 bg-white/[0.02] pointer-events-none" />
                <span className="relative z-10 text-2xl sm:text-4xl font-display font-black text-white tabular-nums tracking-wider">
                  {String(timeLeft.days).padStart(2, "0")}
                </span>
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-neutral-400 mt-2">days</span>
            </div>

            {/* Hours Card */}
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-[4/5] max-w-[100px] bg-gradient-to-b from-[#181818] via-[#101010] to-[#0a0a0a] rounded-xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden group">
                <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/80 z-20 shadow-[0_1px_0_rgba(255,255,255,0.07)]" />
                <div className="absolute inset-x-0 top-0 h-1/2 bg-white/[0.02] pointer-events-none" />
                <span className="relative z-10 text-2xl sm:text-4xl font-display font-black text-white tabular-nums tracking-wider">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-neutral-400 mt-2">hours</span>
            </div>

            {/* Minutes Card */}
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-[4/5] max-w-[100px] bg-gradient-to-b from-[#181818] via-[#101010] to-[#0a0a0a] rounded-xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden group">
                <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/80 z-20 shadow-[0_1px_0_rgba(255,255,255,0.07)]" />
                <div className="absolute inset-x-0 top-0 h-1/2 bg-white/[0.02] pointer-events-none" />
                <span className="relative z-10 text-2xl sm:text-4xl font-display font-black text-white tabular-nums tracking-wider">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-neutral-400 mt-2">minutes</span>
            </div>

            {/* Seconds Card */}
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-[4/5] max-w-[100px] bg-gradient-to-b from-[#1f0d0d] via-[#140606] to-[#0a0a0a] rounded-xl border border-[#FF2E2E]/30 shadow-2xl flex items-center justify-center overflow-hidden group">
                <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/80 z-20 shadow-[0_1px_0_rgba(255,46,46,0.15)]" />
                <div className="absolute inset-x-0 top-0 h-1/2 bg-[#FF2E2E]/[0.05] pointer-events-none" />
                <span className="relative z-10 text-2xl sm:text-4xl font-display font-black text-[#FF2E2E] tabular-nums tracking-wider drop-shadow-[0_0_12px_rgba(255,46,46,0.6)]">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#FF2E2E] mt-2 font-bold">seconds</span>
            </div>
          </div>

          {/* Live Registration Progress Bar */}
          <div className="pt-3 border-t border-white/[0.08]">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <div className="flex items-center gap-1.5 text-neutral-300">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-white">● LIVE</span>
                <span className="text-neutral-400 text-[11px] truncate max-w-[260px] sm:max-w-none">
                  Phase 1 Early Bird Registrations — 84% Claimed (Closes in 48h)
                </span>
              </div>
              <span className="font-bold text-[#FF2E2E] text-xs">84%</span>
            </div>
            {/* Progress Track */}
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden p-[1px] relative">
              <div
                className="h-full bg-gradient-to-r from-[#FF2E2E] via-red-500 to-amber-400 rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(255,46,46,0.5)]"
                style={{ width: "84%" }}
              />
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Link
            href="/#event-websites"
            className="w-full sm:w-auto px-8 py-4 bg-[#FF2E2E] hover:bg-white text-black font-bold uppercase tracking-widest text-xs sm:text-sm transition-all duration-300 shadow-[0_0_30px_rgba(255,46,46,0.65)] hover:scale-105 flex items-center justify-center gap-2 rounded-xl group"
          >
            <span>Event websites</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
          <a
            href="#schedule"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/20 hover:border-white/40 text-white font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-white/10 transition-all duration-300 backdrop-blur-md rounded-xl"
          >
            Explore Schedule
          </a>
          <Link
            href="/#timeline"
            className="w-full sm:w-auto px-8 py-4 border border-[#FF2E2E]/40 hover:border-[#FF2E2E] text-[#FF2E2E] hover:text-white hover:bg-[#FF2E2E]/10 font-bold uppercase tracking-widest text-xs sm:text-sm transition-all duration-300 backdrop-blur-md rounded-xl"
          >
            Summit photo timeline
          </Link>
        </motion.div>
      </div>

      {/* 4. Bottom Carousel Controls & Active Slide Title */}
      <div className="relative z-20 container mx-auto px-4 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-4 bg-black/40 backdrop-blur-sm">
        {/* Active Slide Info */}
        <div className="text-left">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF2E2E]">
            {HERO_SLIDES[currentSlide].tag}
          </span>
          <p className="text-xs sm:text-sm font-semibold text-white truncate max-w-xs sm:max-w-md">
            {HERO_SLIDES[currentSlide].title} &bull; <span className="text-neutral-400 font-normal">{HERO_SLIDES[currentSlide].subtitle}</span>
          </p>
        </div>

        {/* Carousel Indicators & Arrows */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF2E2E] hover:text-black flex items-center justify-center transition-colors"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-1.5">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? "w-6 bg-[#FF2E2E]" : "w-2 bg-white/20"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF2E2E] hover:text-black flex items-center justify-center transition-colors"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
