"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/explore/HeroSection";
import SpotlightBento from "@/components/explore/SpotlightBento";
import AboutSection from "@/components/explore/AboutSection";
import ThematicTracks from "@/components/explore/ThematicTracks";
import ScheduleSection from "@/components/explore/ScheduleSection";
import EventsShowcase from "@/components/explore/EventsShowcase";
import IconsSection from "@/components/explore/IconsSection";
import CSRSection from "@/components/explore/CSRSection";
import SponsorsShowcase from "@/components/explore/SponsorsShowcase";
import TeamShowcase from "@/components/explore/TeamShowcase";
import Link from "next/link";
import { ArrowUpRight, MapPin, Calendar, CheckCircle2 } from "lucide-react";

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white antialiased selection:bg-[#FF2E2E] selection:text-white">
      {/* 1. Sticky Navigation */}
      <Navbar />

      {/* 2. Hero Section (HST2024 Style with Carousel, Marquee & Live Countdown) */}
      <HeroSection />

      {/* 2.5 Spotlight Bento Grid (Flagship Attractions: ConsoNite, Shark Tank, Auto Expo) */}
      <SpotlightBento />

      {/* 3. About Section (Split Narrative + Real Photo Collage + Animated Counters) */}
      <AboutSection />

      {/* 4. Thematic Areas (HST2024 Signature 5-Track Interactive Tabbed Explorer) */}
      <ThematicTracks />

      {/* 5. Summit Schedule (Tentative 3-Day Schedule with Category Filter) */}
      <div className="summit"><ScheduleSection /></div>

      {/* 6. Flagship Events Showcase (14 Events with Category Group Filter & 3D Tilt) */}
      <EventsShowcase />

      {/* 7. Headliners & Hall of Fame Keynote Speakers (Asees Kaur & Flying Beast + Past Speakers) */}
      <IconsSection />

      {/* 8. CSR Activities (Project Jyoti & National Entrepreneurship Olympiad) */}
      <CSRSection />

      {/* 9. Partnership Avenue & Dual-Row Infinite Sponsor Marquee */}
      <SponsorsShowcase />

      {/* 10. Flagship Event Management Team (Patrons, Advisors & Core Committee) */}
      <TeamShowcase />

      {/* 11. Final High-Energy Registration Banner */}
      <section className="py-24 bg-gradient-to-r from-[#FF2E2E] via-[#D00000] to-black relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.15),transparent_70%)] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-white/90 mb-3 block">
              Be Part of Central India&apos;s Flagship E-Summit
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold uppercase tracking-tight mb-8">
              Join Consortium &apos;27
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mb-10 py-8 border-y border-white/20">
              <div className="flex flex-col items-center">
                <span className="text-white/80 font-mono text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-white" /> Dates
                </span>
                <span className="text-xl sm:text-2xl font-bold tracking-tight">
                  05 - 07 Feb 2027
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-white/80 font-mono text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-white" /> Venue
                </span>
                <span className="text-xl sm:text-2xl font-bold tracking-tight">
                  VNIT Nagpur
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-white/80 font-mono text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" /> Applications
                </span>
                <span className="text-xl sm:text-2xl font-bold tracking-tight">
                  See event websites
                </span>
              </div>
            </div>

            <Link
              href="/#event-websites"
              className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-black hover:text-white transition-all duration-300 shadow-2xl hover:scale-105 rounded-xl flex items-center gap-2 group"
            >
              <span>Explore event websites</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <Footer />
    </main>
  );
}
