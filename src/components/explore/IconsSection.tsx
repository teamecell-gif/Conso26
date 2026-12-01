"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Music, Mic, Award } from "lucide-react";
import { speakers } from "@/lib/speakers";
import EditorialHeader from "./EditorialHeader";

interface FeaturedIcon {
  name: string;
  initials: string;
  image: string;
  eventType: string;
  date: string;
  subtitle: string;
  description: string;
  tags: string[];
  iconType: "music" | "talk";
  statsBadge: string;
}

const FEATURED_ICONS: FeaturedIcon[] = [
  {
    name: "ASEES KAUR",
    initials: "AK",
    image: "/extracted_photos/page_19_img_02_xref678_upscaled_1026x1536.jpg",
    eventType: "ConsoNite & Musical Concert",
    date: "07 FEB 2027",
    subtitle: 'The Soulful Voice Behind "Raataan Lambiyan" & "Ve Maahi"',
    description:
      "Celebrated Indian playback sensation and Filmfare award winner. Known for her chart-topping Bollywood hits, electric stage presence, and soulful voice that moves thousands.",
    tags: ["Playback Singer", "Bollywood Artist", "Filmfare Winner", "Live Performer"],
    iconType: "music",
    statsBadge: "100M+ Global Streams",
  },
  {
    name: "GAURAV TANEJA",
    initials: "GT",
    image: "/extracted_photos/page_19_img_01_xref677_upscaled_1080x1353.jpg",
    eventType: "Celebrity Talk Show",
    date: "06 FEB 2027",
    subtitle: 'aka "Flying Beast" • Inspiring Unfiltered Conversations',
    description:
      "IIT Kharagpur alumnus, former commercial pilot, national bodybuilding athlete, and India's preeminent digital creator sharing real-world insights on discipline, fitness, and building iconic digital influence.",
    tags: ["IIT Kharagpur", "Commercial Pilot", "YouTuber", "Fitness Entrepreneur"],
    iconType: "talk",
    statsBadge: "10M+ Digital Community",
  },
];

export default function IconsSection() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSpeakers = speakers.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.role && s.role.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (s.org && s.org.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <section id="icons" className="relative py-28 bg-[#050505] text-white overflow-hidden scroll-mt-20">
      <div id="speakers" className="absolute -top-24" />
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FF2E2E]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* ========================================================= */}
        {/* PART 1: MEET THE ICONS (HST2024 Special Guests Style) */}
        {/* ========================================================= */}
        {/* Feature 12: Editorial Section Header */}
        <EditorialHeader
          sectionIndex="05"
          sectionTag="ICONS"
          primaryTitle="Meet The"
          secondaryTitle="Icons"
          description="Witness an electrifying celebration of stardom, motivation, and leadership with our headline guests."
        />

        {/* Featured Headliner Cards: Two Large Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-28">
          {FEATURED_ICONS.map((icon, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty("--mouse-x", "-500px");
                e.currentTarget.style.setProperty("--mouse-y", "-500px");
              }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-black border border-[#FF2E2E]/40 p-8 sm:p-10 transition-all duration-500 hover:border-[#FF2E2E] hover:shadow-[0_0_50px_rgba(255,46,46,0.25)] group flex flex-col justify-between"
              style={{
                background: `radial-gradient(600px circle at var(--mouse-x, -500px) var(--mouse-y, -500px), rgba(239, 68, 68, 0.4), rgba(255, 255, 255, 0.04) 40%, rgba(255, 255, 255, 0.01) 80%)`,
              }}
            >
              {/* Inner ambient glow */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#FF2E2E]/15 rounded-full blur-3xl pointer-events-none group-hover:bg-[#FF2E2E]/25 transition-all duration-700" />

              <div>
                {/* Badges Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF2E2E] text-black shadow-[0_0_15px_rgba(255,46,46,0.5)]">
                    {icon.iconType === "music" ? (
                      <Music className="w-3.5 h-3.5" />
                    ) : (
                      <Mic className="w-3.5 h-3.5" />
                    )}
                    {icon.eventType}
                  </div>

                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-white/10 text-neutral-200 border border-white/10">
                    <Calendar className="w-3.5 h-3.5 text-[#FF2E2E]" />
                    {icon.date}
                  </div>
                </div>

                {/* Avatar and Identity */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                  <div className="relative w-36 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#FF2E2E]/80 shadow-[0_0_35px_rgba(255,46,46,0.35)] shrink-0 group-hover:scale-[1.03] transition-all duration-500 bg-neutral-950">
                    <Image
                      src={icon.image}
                      alt={icon.name}
                      fill
                      className="object-cover object-top grayscale-[10%] contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500"
                      sizes="(max-width: 640px) 144px, 176px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <div className="text-center sm:text-left flex-1">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF2E2E] block mb-1">
                      {icon.statsBadge}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold uppercase tracking-tight text-white group-hover:text-[#FF2E2E] transition-colors">
                      {icon.name}
                    </h3>
                    <p className="mt-1.5 text-neutral-300 text-xs sm:text-sm font-medium">
                      {icon.subtitle}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {icon.description}
                </p>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {icon.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-md text-xs font-medium bg-white/5 border border-white/10 text-neutral-300 group-hover:border-[#FF2E2E]/40 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ========================================================= */}
        {/* PART 2: HALL OF FAME / PAST SPEAKERS (HST2024 Style) */}
        {/* ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-neutral-400 text-xs font-mono tracking-widest uppercase mb-4">
            <Award className="w-3.5 h-3.5 text-[#FF2E2E]" />
            Hall of Fame
          </div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold uppercase tracking-tight">
            Distinguished <span className="text-[#FF2E2E]">Speakers &amp; Jury</span>
          </h3>
          <p className="mt-3 text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Over 15 years, Consortium has hosted visionary leaders, union ministers, defense heroes, and founders who addressed over 15,000 attendees.
          </p>

          <Image src="/summit-archive/tedx-microphone.webp" alt="A speaker with a microphone at TEDx VNIT" width={720} height={480} className="mt-6 w-full max-h-80 object-cover object-[center_35%]" />

          {/* Search / Filter Input */}
          <div className="mt-6 max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search speaker by name, company, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-[#FF2E2E] focus:outline-none text-xs sm:text-sm font-mono text-white placeholder-neutral-500 transition-colors"
            />
          </div>
        </div>

        {/* Speaker Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredSpeakers.slice(0, 16).map((speaker, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
              className="group relative rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-5 flex flex-col items-center text-center transition-all duration-300 hover:border-[#FF2E2E] hover:shadow-[0_0_25px_rgba(255,46,46,0.2)] hover:-translate-y-1"
            >
              {/* Name */}
              <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#FF2E2E] transition-colors leading-tight">
                {speaker.name}
              </h4>

              {/* Role & Org */}
              {speaker.role && (
                <p className="text-neutral-400 text-xs font-mono mt-1 leading-snug line-clamp-2">
                  {speaker.role}
                </p>
              )}
              {speaker.org && (
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#FF2E2E] mt-1 block">
                  {speaker.org}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
