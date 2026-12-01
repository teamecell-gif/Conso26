"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, TrendingUp, Users, HeartHandshake, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import EditorialHeader from "./EditorialHeader";

interface ThematicTrack {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  tag: string;
  description: string;
  image: string;
  imageCaption: string;
  highlights: string[];
  eventsIncluded: string[];
}

const tracks: ThematicTrack[] = [
  {
    id: "innovation",
    title: "Innovation & Incubation",
    subtitle: "Turn Groundbreaking Ideas Into High-Growth Scalable Ventures",
    icon: Rocket,
    tag: "Pillar 01",
    description:
      "Catalyzing early-stage collegiate founders with direct access to angel syndicates, institutional venture funds, and national incubation. Selected startups pitch before leading investors for term sheets and non-dilutive grant capital.",
    image: "/summit-archive/bootcamp-auditorium.webp",
    imageCaption: "Ideation Bootcamp, Consortium ’25",
    highlights: [
      "Over ₹10 Lakhs in non-dilutive grants & direct prize pools",
      "One-on-one investor speed dating with marquee VCs",
      "Incubation opportunities with E-Cell VNIT and partner incubators",
      "National media showcase and customer acquisition spotlight",
    ],
    eventsIncluded: ["Startup Conclave", "Startup Expo", "Shark Tank Conso"],
  },
  {
    id: "finance",
    title: "Fintech & Market Strategy",
    subtitle: "Navigate Market Volatility, Master Capital Allocation & Outbid The Rest",
    icon: TrendingUp,
    tag: "Pillar 02",
    description:
      "Simulating high-pressure financial trading floors and high-stakes auction rooms. Test your quantitative acumen, market sentiment analysis, and risk management under real-time market dynamics.",
    image: "/extracted_photos/page_10_img_01_xref593_upscaled_1844x1230.jpg",
    imageCaption: "Live Wallstreet Trading Floor Simulation",
    highlights: [
      "Live simulated stock trading with real-time exchange tickers",
      "Virtual IPL & FIFA franchise squad bidding competitions",
      "Portfolio hedging, valuation modeling, and financial analytics challenges",
      "Cash awards and verified trading platform credentials",
    ],
    eventsIncluded: ["Wallstreet", "IPL Auction", "FIFA Auction"],
  },
  {
    id: "leadership",
    title: "Leadership & Corporate Strategy",
    subtitle: "Think Like A CEO, Decide Under Pressure, Hustle With Limited Means",
    icon: Users,
    tag: "Pillar 03",
    description:
      "Challenging the sharpest minds to solve complex corporate bottlenecks, execute high-risk turnaround decisions, and maximize profits from minimal starting capital in fast-paced executive simulations.",
    image: "/extracted_photos/page_11_img_01_xref601_upscaled_1844x1383.jpg",
    imageCaption: "Executive Case Study & Boardroom Defense",
    highlights: [
      "Simulated corporate boardrooms and crisis management scenarios",
      "The legendary ₹100 seed-capital profit maximization challenge",
      "Live presentation defense before industry MDs and strategy consultants",
      "Executive mentorship and national management accolades",
    ],
    eventsIncluded: ["CEO Challenge", "Jugaad", "Investor Summit"],
  },
  {
    id: "sustainability",
    title: "Social Impact & Sustainability",
    subtitle: "Fostering Inclusive Growth Aligned With Global Development Goals",
    icon: HeartHandshake,
    tag: "Pillar 04",
    description:
      "Harnessing the power of sustainable business models to solve grassroots societal challenges. From empowering visually impaired athletes to school-level entrepreneurship literacy across India.",
    image: "/summit-archive/hult-prize-awards.webp",
    imageCaption: "Hult Prize presentations at VNIT Nagpur",
    highlights: [
      "Pan-India Olympiad impacting school students in Grades 6-12",
      "Sports and skill workshops empowering visually impaired women",
      "UN Sustainable Development Goals (SDG) startup tracks",
      "Corporate social responsibility & impact investor network",
    ],
    eventsIncluded: ["Project Jyoti", "National Entrepreneurship Olympiad", "Hult Prize"],
  },
  {
    id: "extravaganza",
    title: "Stardom, Culture & Entertainment",
    subtitle: "Where High-Octane Business Meets Unforgettable Celebrations",
    icon: Sparkles,
    tag: "Pillar 05",
    description:
      "Consortium isn't just about pitch decks; it's a vibrant celebration of youth culture, star power, and motorsport thrills. Unwind at the largest concert in central India alongside thrilling supercars and gourmet flavors.",
    image: "/summit-archive/consonite-vocalist.webp",
    imageCaption: "ConsoNite Musical Concert Experience",
    highlights: [
      "Star-studded ConsoNite concert featuring Bollywood sensation Asees Kaur",
      "Live interactive talk show with Gaurav Taneja (Flying Beast)",
      "High-octane Auto Expo supercars and superbikes campus showcase",
      "Open-air multi-cuisine Food Fest with 30+ curated gourmet stalls",
    ],
    eventsIncluded: ["ConsoNite", "Talk Show", "Auto Expo", "Food Fest", "TEDxVNIT"],
  },
];

export default function ThematicTracks() {
  const [activeTab, setActiveTab] = useState<string>("innovation");
  const currentTrack = tracks.find((t) => t.id === activeTab) || tracks[0];

  return (
    <section id="thematic-tracks" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FF2E2E]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Feature 12: Editorial Section Header */}
        <EditorialHeader
          sectionIndex="02"
          sectionTag="PILLARS"
          primaryTitle="Thematic"
          secondaryTitle="Areas"
          description="Consortium '27 is architected around 5 core focus pillars spanning cutting-edge venture building, high finance, executive challenges, social impact, and mega entertainment."
        />

        {/* Horizontal Tab Navigation (Responsive Centered Wrap with Edge Fade Mask) */}
        <div className="flex flex-wrap items-center justify-center gap-3 pb-4 mb-10 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] sm:[mask-image:none]">
          {tracks.map((track) => {
            const Icon = track.icon;
            const isActive = track.id === activeTab;
            return (
              <button
                key={track.id}
                onClick={() => setActiveTab(track.id)}
                className={`relative flex items-center gap-2.5 px-5 py-3.5 rounded-2xl font-mono text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shrink-0 border z-10 ${
                  isActive
                    ? "text-black font-bold border-[#FF2E2E]"
                    : "bg-white/[0.03] text-neutral-300 border-white/10 hover:border-white/30 hover:bg-white/[0.06]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeThemePill"
                    className="absolute inset-0 bg-[#FF2E2E] rounded-2xl shadow-[0_0_30px_rgba(255,46,46,0.55)] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`w-4 h-4 ${isActive ? "text-black" : "text-[#FF2E2E]"}`} />
                <span>{track.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Track Showcase Card with AnimatePresence */}
        <div className="relative rounded-3xl bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-black border border-white/10 p-6 sm:p-10 lg:p-14 overflow-hidden backdrop-blur-xl shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              {/* Left Column: Details & Highlights */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FF2E2E]/40 text-[#FF2E2E] text-xs font-mono tracking-widest uppercase bg-[#FF2E2E]/5">
                  {currentTrack.tag}
                </div>

                <h3 className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tight text-white">
                  {currentTrack.title}
                </h3>

                <p className="text-[#FF2E2E] font-mono text-sm sm:text-base font-semibold">
                  {currentTrack.subtitle}
                </p>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                  {currentTrack.description}
                </p>

                {/* Highlights Checklist */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                    Track Highlights &amp; Deliverables:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentTrack.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-[#FF2E2E] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Events Included Pills */}
                <div className="pt-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2.5">
                    Flagship Events Under This Track:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentTrack.eventsIncluded.map((evt, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-medium"
                      >
                        {evt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Photo Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-white/15 shadow-2xl group">
                  <Image
                    src={currentTrack.image}
                    alt={currentTrack.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-white bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                      {currentTrack.imageCaption}
                    </span>
                    <a
                      href="#events"
                      className="w-10 h-10 rounded-full bg-[#FF2E2E] text-black flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                      aria-label="View Events"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
