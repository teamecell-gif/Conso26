"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Building2, Flame, Award, ArrowRight } from "lucide-react";
import EditorialHeader from "./EditorialHeader";
import SpecularCard from "@/components/SpecularCard";

interface StatItem {
  label: string;
  sublabel: string;
  value: number;
  prefix?: string;
  suffix: string;
  icon: React.ElementType;
  span?: string;
}

const stats: StatItem[] = [
  { label: "Footfall", sublabel: "Summit Attendees & Pan-India Delegates", value: 15000, suffix: "+", icon: Users, span: "lg:col-span-4" },
  { label: "Colleges", sublabel: "Leading Technical & B-School Campuses", value: 300, suffix: "+", icon: Building2, span: "lg:col-span-4" },
  { label: "Grants & Prizes", sublabel: "Direct Seed Grants & Non-Dilutive Capital", value: 10, prefix: "₹", suffix: "L+", icon: Award, span: "lg:col-span-4" },
  { label: "Speakers & Mentors", sublabel: "30+ Keynotes / 300+ Mentors & Ecosystem Jury", value: 30, suffix: "+", icon: Award, span: "lg:col-span-6" },
  { label: "Events & Competitions", sublabel: "Flagship Arenas & Venture Challenges", value: 14, suffix: "+", icon: Flame, span: "lg:col-span-6" },
];

function Counter({ value, prefix = "", suffix }: { value: number; prefix?: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let hasStarted = false;
    let animationFrame = 0;
    const duration = 1600;

    const start = (startTime: number) => {
      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.round(value * easeOut));
        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(step);
        }
      };
      animationFrame = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!hasStarted && entries.some((entry) => entry.isIntersecting)) {
          hasStarted = true;
          start(performance.now());
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Decorative Background Lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#FF2E2E]/10 rounded-full blur-[140px] pointer-events-none animate-mesh" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#FF2E2E]/10 rounded-full blur-[140px] pointer-events-none animate-mesh-reverse" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Feature 12: Editorial Section Header */}
        <EditorialHeader
          sectionIndex="01"
          sectionTag="ABOUT"
          primaryTitle="About"
          secondaryTitle="Consortium"
          description="The annual flagship entrepreneurship summit hosted by E-Cell VNIT, uniting the stakeholders of the Indian startup ecosystem on a single platform."
        />

        {/* Split Layout: Left Story + Right Visual Collage (HST2024 Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Left Column: Narrative & Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <SpecularCard className="shadow-2xl" innerClassName="p-8 sm:p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF2E2E]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-5 text-neutral-300 text-sm sm:text-base leading-relaxed">
                <p>
                  <strong className="text-white font-semibold text-lg sm:text-xl block mb-2">
                    Visvesvaraya National Institute of Technology (VNIT Nagpur)
                  </strong>
                  Consistently ranked among the premier engineering institutions in India with the status of an{" "}
                  <span className="text-white font-medium">&quot;Institute of National Importance&quot;</span>, VNIT caters to over 4,500 students and serves as a bedrock of technological and entrepreneurial innovation.
                </p>

                <p>
                  <strong className="text-white font-semibold">E-Cell VNIT</strong>, established in 2003, is the driving force behind this revolution. Over two decades, E-Cell has mentored and accelerated more than{" "}
                  <span className="text-[#FF2E2E] font-semibold">5,000+ startups</span>, impacting upwards of{" "}
                  <span className="text-white font-semibold">200,000 students and founders</span> nationwide while instilling social responsibility and leadership.
                </p>

                <p>
                  <strong className="text-white font-semibold">Consortium &apos;27</strong> represents the 15-year culmination of this legacy: a high-energy confluence of startup pitching (
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">Shark Tank Conso</span>,{" "}
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">Startup Conclave</span>), financial simulations (
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">Wallstreet</span>,{" "}
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">IPL Auction</span>), executive competitions (
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">CEO</span>,{" "}
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">Jugaad</span>), and celebrated cultural experiences (
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">ConsoNite</span> with Asees Kaur,{" "}
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">Auto Expo</span>,{" "}
                  <span className="text-white font-medium underline decoration-red-500/50 underline-offset-4 hover:text-[#FF2E2E] transition-colors cursor-pointer">Food Fest</span>).
                </p>

                <div className="pt-4 flex flex-wrap gap-4 items-center">
                  <a
                    href="#events"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF2E2E] hover:bg-white text-black font-bold uppercase text-xs tracking-widest rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(255,46,46,0.4)] group"
                  >
                    <span>Explore Flagship Events</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#thematic-tracks"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 hover:border-white/30 text-white font-bold uppercase text-xs tracking-widest rounded-xl transition-all"
                  >
                    <span>View Focus Pillars</span>
                  </a>
                </div>
              </div>
            </SpecularCard>
          </motion.div>

          {/* Right Column: Layered Photo Collage from Real Summit Photos */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full h-[400px] sm:h-[480px]">
              {/* Main Background Photo (Campus / Summit Hall) */}
              <div className="absolute top-0 right-0 w-[85%] h-[75%] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/extracted_photos/page_02_img_02_xref949_upscaled_1659x981.jpg"
                  alt="VNIT Nagpur Campus"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-xs font-mono uppercase tracking-wider text-white/90 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md border border-white/10">
                  VNIT Nagpur Campus
                </span>
              </div>

              {/* Front Overlapping Photo (Summit Arena / Crowd) */}
              <div className="absolute bottom-0 left-0 w-[75%] h-[60%] rounded-3xl overflow-hidden border-2 border-[#FF2E2E]/60 shadow-[0_0_40px_rgba(255,46,46,0.3)] z-10">
                <Image
                  src="/summit-archive/expo-booth.webp"
                  alt="Visitors in conversation with exhibitors at a Startup Expo stall"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-xs font-mono uppercase tracking-wider text-white/90 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md border border-white/10">
                  Startup Expo
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature 18: Asymmetric Architectural Swiss Stats Grid */}
        <div className="rounded-3xl border border-white/[0.08] bg-black/40 backdrop-blur-xl overflow-hidden shadow-2xl divide-y divide-white/[0.08]">
          {/* Row 1: 3-Column Primary Ecosystem Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            {stats.slice(0, 3).map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group relative p-8 sm:p-10 flex flex-col justify-between hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-400">
                      Metric [ 0{idx + 1} ]
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF2E2E]/10 border border-[#FF2E2E]/30 flex items-center justify-center text-[#FF2E2E] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    {/* Oversized Numeral scaling with clamp(3.5rem, 6vw, 6rem) */}
                    <div className="text-[clamp(3.5rem,6vw,6rem)] font-display font-extrabold leading-none tracking-tight text-white mb-2 tabular-nums group-hover:text-[#FF2E2E] transition-colors">
                      <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider">
                      {stat.label}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400 mt-1">
                      {stat.sublabel}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Row 2: 2-Column Asymmetric Deep-Dive Metrics (Speakers & Mentors / Events) */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            {stats.slice(3, 5).map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx + 3}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: (idx + 3) * 0.1 }}
                  className="group relative p-8 sm:p-10 flex flex-col justify-between hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-400">
                      Metric [ 0{idx + 4} ]
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF2E2E]/10 border border-[#FF2E2E]/30 flex items-center justify-center text-[#FF2E2E] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <div className="text-[clamp(3.5rem,6vw,6rem)] font-display font-extrabold leading-none tracking-tight text-white mb-2 tabular-nums group-hover:text-[#FF2E2E] transition-colors">
                      <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider">
                      {stat.label}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400 mt-1">
                      {stat.sublabel}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
