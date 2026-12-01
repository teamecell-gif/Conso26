"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, GraduationCap, Eye, Users, Trophy, Sparkles } from "lucide-react";
import EditorialHeader from "./EditorialHeader";

const focusAreas = [
  {
    icon: Heart,
    title: "Women's Health & Empowerment",
    desc: "Targeted skill development, leadership mentorship, and sports inclusivity for young women.",
  },
  {
    icon: Users,
    title: "Underserved Communities",
    desc: "Uplifting marginalized youth through access to entrepreneurship and practical technology training.",
  },
  {
    icon: GraduationCap,
    title: "Youth Entrepreneurship",
    desc: "Cultivating business problem-solving, financial acumen, and public speaking in school students.",
  },
  {
    icon: Eye,
    title: "Accessible Education",
    desc: "Ensuring equal educational opportunities and free learning modules across all socio-economic strata.",
  },
];

export default function CSRSection() {
  return (
    <section id="csr" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#FF2E2E]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#FF2E2E]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Feature 12: Editorial Section Header */}
        <EditorialHeader
          sectionIndex="06"
          sectionTag="IMPACT"
          primaryTitle="CSR &amp;"
          secondaryTitle="Social Responsibility"
          description="Consortium believes entrepreneurship is fundamentally about national Social Responsibility. Beyond technology and finance, we actively champion community inclusion and empowerment."
        />

        {/* 4 Focus Area Cards in a Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-[#FF2E2E]/50 hover:bg-white/[0.06] hover:-translate-y-1 group"
              >
                {/* Icon in Red Glowing Circle */}
                <div className="w-14 h-14 rounded-2xl bg-[#FF2E2E]/15 border border-[#FF2E2E]/30 flex items-center justify-center text-[#FF2E2E] mb-5 shadow-[0_0_20px_rgba(255,46,46,0.35)] group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-white font-bold text-base mb-2">
                  {area.title}
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed">
                  {area.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* 2 Flagship Initiatives (Project Jyoti & NEO) Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Project Jyoti */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-black border border-white/10 p-8 sm:p-10 relative overflow-hidden backdrop-blur-xl flex flex-col justify-between group hover:border-[#FF2E2E]/60 transition-all duration-500 shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF2E2E]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#FF2E2E]/20 transition-all duration-500" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF2E2E]/10 border border-[#FF2E2E]/30 text-[#FF2E2E] text-xs font-mono uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Inclusivity Through Sports
              </div>

              <h3 className="text-3xl font-display font-bold uppercase tracking-tight text-white mb-2 group-hover:text-[#FF2E2E] transition-colors">
                PROJECT JYOTI
              </h3>

              <p className="text-[#FF2E2E] text-sm font-semibold tracking-wide mb-4">
                Empowering Through Sports &bull; Inspiring Through Inclusion
              </p>

              <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                Project Jyoti is a flagship social initiative focused on empowering visually impaired women through accessible sports and life-skill development. It has organized dedicated football training camps for blind women and chess masterclasses for visually impaired individuals in collaboration with national social organizations.
              </p>

              <div className="space-y-2.5 pt-2 border-t border-white/10 text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[#FF2E2E] font-bold">&bull;</span>
                  <span>Promoting self-reliance, physical independence, and confidence</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[#FF2E2E] font-bold">&bull;</span>
                  <span>Creating equal athletic and recreational platforms</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: NEO (National Entrepreneurship Olympiad) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-black border border-white/10 p-8 sm:p-10 relative overflow-hidden backdrop-blur-xl flex flex-col justify-between group hover:border-[#FF2E2E]/60 transition-all duration-500 shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF2E2E]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#FF2E2E]/20 transition-all duration-500" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF2E2E]/10 border border-[#FF2E2E]/30 text-[#FF2E2E] text-xs font-mono uppercase tracking-wider mb-4">
                <Trophy className="w-3.5 h-3.5" />
                PAN-India School Initiative
              </div>

              <h3 className="text-3xl font-display font-bold uppercase tracking-tight text-white mb-2 group-hover:text-[#FF2E2E] transition-colors">
                NATIONAL ENTREPRENEURSHIP OLYMPIAD (NEO)
              </h3>

              <p className="text-[#FF2E2E] text-sm font-semibold tracking-wide mb-4">
                Nurturing Young Minds &bull; Building Future Innovators
              </p>

              <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                A completely free, pan-India examination and skill-building program for middle and high-school students (Grades 6–12). Designed to introduce entrepreneurial thinking, basic economics, public speaking, and critical problem-solving at an early formative age.
              </p>

              <div className="space-y-2.5 pt-2 border-t border-white/10 text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[#FF2E2E] font-bold">&bull;</span>
                  <span>Free structured entrepreneurial curriculum and case challenges</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[#FF2E2E] font-bold">&bull;</span>
                  <span>Thousands of student participants from 300+ schools across India</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
