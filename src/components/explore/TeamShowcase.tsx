"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";
import EditorialHeader from "./EditorialHeader";

interface Member {
  name: string;
  position: string;
  group: "Patrons & Advisors" | "Core Leadership" | "Department Heads";
  linkedin?: string;
  email?: string;
}

const allMembers: Member[] = [
  {
    name: "Dr. P. L. Patel",
    position: "Director, VNIT Nagpur",
    group: "Patrons & Advisors",
  },
  {
    name: "Dr. Amrut Agasti",
    position: "Professor Incharge, E-Cell",
    group: "Patrons & Advisors",
  },
  {
    name: "Dr. Ashish P. Khatri",
    position: "Professor Incharge, E-Cell",
    group: "Patrons & Advisors",
  },
  {
    name: "Dr. Piyush P. Wanjari",
    position: "Professor Incharge, E-Cell",
    group: "Patrons & Advisors",
  },
  {
    name: "Abhijeet Singh",
    position: "President, E-Cell VNIT",
    group: "Core Leadership",
    linkedin: "https://linkedin.com",
    email: "mailto:team_ecell@vnit.ac.in",
  },
  {
    name: "Tanvi Malode",
    position: "Vice President, E-Cell VNIT",
    group: "Core Leadership",
    linkedin: "https://linkedin.com",
    email: "mailto:team_ecell@vnit.ac.in",
  },
  {
    name: "Prashant T Labde",
    position: "Treasurer, E-Cell VNIT",
    group: "Core Leadership",
    linkedin: "https://linkedin.com",
    email: "mailto:team_ecell@vnit.ac.in",
  },
  {
    name: "Aryan Singh",
    position: "Head of Technical Affairs",
    group: "Department Heads",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Prince Kumar",
    position: "Head of Brand Marketing",
    group: "Department Heads",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Sahil Shetty",
    position: "Head of Public Relations",
    group: "Department Heads",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Pragya Chakravarty",
    position: "Head of Operations & Planning",
    group: "Department Heads",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Dhruv Jindal",
    position: "Head of Growth & Partnerships",
    group: "Department Heads",
    linkedin: "https://linkedin.com",
  },
];

const TABS = ["All Members", "Patrons & Advisors", "Core Leadership", "Department Heads"] as const;

export default function TeamShowcase() {
  const [activeTab, setActiveTab] = useState<string>("All Members");

  const filteredMembers = allMembers.filter((m) => {
    if (activeTab === "All Members") return true;
    return m.group === activeTab;
  });

  return (
    <section id="team" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[500px] bg-[#FF2E2E]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Section Heading (HST2024 Style) */}
        {/* Feature 12: Editorial Section Header */}
        <EditorialHeader
          sectionIndex="08"
          sectionTag="ARCHITECTS"
          primaryTitle="The Architects"
          secondaryTitle="Management Team"
          description="The mentors, administrative leadership, and core student visionaries powering Central India's largest entrepreneurship summit."
        />

        <figure className="mb-10">
          <Image src="/summit-archive/expo-group.webp" width={1680} height={1120} sizes="(max-width: 768px) 92vw, 70vw"
            alt="A group gathered between the stalls at Startup Expo" className="mx-auto max-h-96 w-auto max-w-full object-contain" />
          <figcaption className="mt-2 text-center text-sm text-neutral-400">Between sessions at Startup Expo. <Link className="underline underline-offset-4" href="/team">Meet the team</Link></figcaption>
        </figure>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 ${
                activeTab === tab
                  ? "bg-[#FF2E2E] text-black font-bold shadow-[0_0_20px_rgba(255,46,46,0.5)]"
                  : "bg-white/[0.03] text-neutral-300 border border-white/10 hover:border-white/30 hover:bg-white/[0.06]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Member Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredMembers.map((member) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={member.name}
                className="group relative rounded-2xl overflow-hidden bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-[#FF2E2E]/60 hover:shadow-[0_0_30px_rgba(255,46,46,0.2)] hover:-translate-y-1.5"
              >
                {/* Name */}
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FF2E2E] transition-colors leading-tight">
                  {member.name}
                </h3>

                {/* Position */}
                <p className="text-xs font-mono text-neutral-400 mt-1 uppercase tracking-wider">
                  {member.position}
                </p>

                {/* Group Tag */}
                <span className="text-[10px] font-mono text-[#FF2E2E] mt-2 px-2.5 py-0.5 rounded-full bg-[#FF2E2E]/10 border border-[#FF2E2E]/20">
                  {member.group}
                </span>

                {/* Social Links if available */}
                {(member.linkedin || member.email) && (
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${member.name} LinkedIn`}
                        className="w-7 h-7 rounded-lg bg-white/5 hover:bg-[#FF2E2E] hover:text-black flex items-center justify-center transition-colors text-white/70"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {member.email && (
                      <a
                        href={member.email}
                        aria-label={`${member.name} Email`}
                        className="w-7 h-7 rounded-lg bg-white/5 hover:bg-[#FF2E2E] hover:text-black flex items-center justify-center transition-colors text-white/70"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
