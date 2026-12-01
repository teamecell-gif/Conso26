"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { events, type EventItem } from "@/lib/events";
import EditorialHeader from "./EditorialHeader";

export { events };
export type { EventItem };

const FILTER_GROUPS = ["All", "Pitching", "Finance", "Leadership", "Experience"] as const;

export default function EventsShowcase() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredEvents = events.filter((e) => {
    if (activeFilter === "All") return true;
    return e.categoryGroup === activeFilter;
  });

  return (
    <section id="events" className="relative py-28 bg-[#050505] text-white overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Decorative Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#FF2E2E]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Feature 12: Editorial Section Header */}
        <EditorialHeader
          sectionIndex="04"
          sectionTag="EVENTS"
          primaryTitle="Events Under"
          secondaryTitle="CONSO"
          description="High-stakes venture pitching, simulated stock markets, boardroom turnaround challenges, and electric cultural celebrations."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {FILTER_GROUPS.map((group) => (
            <button
              key={group}
              onClick={() => setActiveFilter(group)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-mono tracking-wider uppercase transition-all duration-300 ${
                activeFilter === group
                  ? "bg-[#FF2E2E] text-black font-bold shadow-[0_0_20px_rgba(255,46,46,0.5)]"
                  : "bg-white/[0.03] text-neutral-300 border border-white/10 hover:border-white/30 hover:bg-white/[0.06]"
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* 3-Column Responsive Grid with Staggered Motion */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredEvents.map((event) => (
              <motion.a
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={event.title}
                href={event.link}
                target="_blank"
                rel="noreferrer"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.setProperty("--mouse-x", "-500px");
                  e.currentTarget.style.setProperty("--mouse-y", "-500px");
                }}
                className="group relative flex flex-col justify-between p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl overflow-hidden hover:border-[#FF2E2E]/60 transition-all duration-500 shadow-xl hover:shadow-[0_0_40px_rgba(255,46,46,0.2)] hover:-translate-y-1.5"
                style={{
                  background: `radial-gradient(600px circle at var(--mouse-x, -500px) var(--mouse-y, -500px), rgba(239,68,68,0.35), rgba(255,255,255,0.03) 40%, rgba(255,255,255,0.01) 80%)`,
                }}
              >
                {/* Hover Ambient Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF2E2E]/20 via-[#FF2E2E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    {/* Top Row: Category Badge & Arrow */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 text-[11px] font-mono border border-white/20 rounded-full text-white/80 uppercase tracking-wider bg-black/40 backdrop-blur-sm group-hover:border-[#FF2E2E]/50 group-hover:text-white transition-colors">
                        {event.category}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 group-hover:text-black group-hover:bg-[#FF2E2E] group-hover:border-[#FF2E2E] transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>

                    <div className="mb-3">
                      <h3 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-white group-hover:text-[#FF2E2E] transition-colors leading-tight line-clamp-2">
                        {event.title}
                      </h3>
                    </div>

                    {/* Tagline */}
                    <p className="text-xs font-mono text-[#FF2E2E] font-medium tracking-wide mb-3">
                      {event.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 group-hover:text-neutral-300 transition-colors">
                      {event.description}
                    </p>
                  </div>

                  {event.link && <span className="pt-4 border-t border-white/10 text-sm">Visit event website ↗</span>}
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
