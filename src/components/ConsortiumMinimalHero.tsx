"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll
} from "framer-motion";
import { ArrowUpRight, Sparkles, Play } from "lucide-react";

const TITLE_CHARS = "CONSORTIUM".split("");
const FLIP_WORDS = ["founders", "capital", "rebels", "builders"];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  color: string;
  alpha: number;
  isBurst?: boolean;
  life?: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Magnetic Button with Cursor Pull Physics
 */
function MagneticButton({
  children,
  href,
  onClick,
  className = ""
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.32);
    y.set(dy * 0.32);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={btnRef}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.94 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export default function ConsortiumMinimalHero({
  onExploreClick,
  onWatchReelClick
}: {
  onExploreClick?: () => void;
  onWatchReelClick?: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const badgeRef = useRef<HTMLButtonElement>(null);

  const [wordIdx, setWordIdx] = useState(0);
  const [ignitionCount, setIgnitionCount] = useState(0);

  // Pointer coordinates for Canvas + 3D tilt
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const burstQueueRef = useRef<{ x: number; y: number; count: number }[]>([]);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-3.5, 3.5]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  // Word flipper interval
  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % FLIP_WORDS.length);
    }, 2300);
    return () => clearInterval(id);
  }, []);

  // Interactive Particle Constellation + Click Shockwave Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = heroRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = section.clientWidth;
    let height = section.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const palette = ["#FF2E2E", "#FFFFFF", "#FF6B6B"];
    const baseCount = width < 768 ? 42 : 78;

    const particles: Particle[] = Array.from({ length: baseCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      baseRadius: Math.random() * 1.8 + 0.8,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: Math.random() * 0.55 + 0.25
    }));

    const shockwaves: Shockwave[] = [];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Process any queued click/ignition bursts
      while (burstQueueRef.current.length > 0) {
        const b = burstQueueRef.current.shift()!;
        shockwaves.push({ x: b.x, y: b.y, radius: 6, alpha: 0.9 });
        for (let i = 0; i < b.count; i++) {
          const angle = (Math.PI * 2 * i) / b.count + Math.random() * 0.4;
          const speed = Math.random() * 6 + 2.2;
          particles.push({
            x: b.x,
            y: b.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            baseRadius: Math.random() * 2.4 + 1.1,
            color: i % 2 === 0 ? "#FF2E2E" : "#FFFFFF",
            alpha: 1,
            isBurst: true,
            life: 1
          });
        }
      }

      // Draw expanding shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += 5.5;
        sw.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 46, 46, ${sw.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (sw.alpha < 0.03) shockwaves.splice(i, 1);
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        if (p.isBurst) {
          p.vx *= 0.95;
          p.vy *= 0.95;
          p.vy += 0.05;
          p.life = (p.life ?? 1) - 0.022;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
        } else {
          // Cursor magnetic swirl / gentle repulsion
          if (pointerRef.current.active) {
            const dx = pointerRef.current.x - p.x;
            const dy = pointerRef.current.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              const force = (170 - dist) / 170;
              // Swirl tangentially + slight pull
              p.vx += (dx / dist) * force * 0.08 - (dy / dist) * force * 0.12;
              p.vy += (dy / dist) * force * 0.08 + (dx / dist) * force * 0.12;
            }
          }

          // Clamp ambient velocity
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 2.2) {
            p.vx *= 0.95;
            p.vy *= 0.95;
          }

          // Wrap edges cleanly
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.baseRadius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.isBurst ? (p.life ?? 0) : p.alpha;
        ctx.fill();
      }

      // Constellation hairlines near cursor
      if (pointerRef.current.active) {
        ctx.lineWidth = 0.7;
        for (let i = 0; i < Math.min(particles.length, baseCount); i++) {
          const p1 = particles[i];
          const dCursor = Math.hypot(pointerRef.current.x - p1.x, pointerRef.current.y - p1.y);
          if (dCursor < 155) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(pointerRef.current.x, pointerRef.current.y);
            ctx.strokeStyle = `rgba(255, 46, 46, ${(1 - dCursor / 155) * 0.42})`;
            ctx.globalAlpha = 1;
            ctx.stroke();

            for (let j = i + 1; j < Math.min(particles.length, baseCount); j++) {
              const p2 = particles[j];
              const dPair = Math.hypot(p1.x - p2.x, p1.y - p2.y);
              if (dPair < 95) {
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dPair / 95) * 0.15})`;
                ctx.stroke();
              }
            }
          }
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    pointerRef.current = { x: px, y: py, active: true };
    mouseX.set(px / rect.width);
    mouseY.set(py / rect.height);
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLElement>) => {
    // Spawn spark burst anywhere user clicks on background
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    burstQueueRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      count: 24
    });
  };

  const triggerIgnition = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIgnitionCount((c) => c + 1);
    setWordIdx((prev) => (prev + 1) % FLIP_WORDS.length);
    if (!heroRef.current || !badgeRef.current) return;
    const heroRect = heroRef.current.getBoundingClientRect();
    const bRect = badgeRef.current.getBoundingClientRect();
    burstQueueRef.current.push({
      x: bRect.left - heroRect.left + bRect.width / 2,
      y: bRect.top - heroRect.top + bRect.height / 2,
      count: 42
    });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleSectionClick}
      className="relative min-h-screen w-full bg-[#050505] text-white flex flex-col justify-center items-center overflow-hidden px-4 sm:px-8 select-none cursor-crosshair"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Geist', 'Inter', system-ui, -apple-system, sans-serif"
      }}
    >
      <style>{`
        .hero-display {
          font-family: 'Syne', 'Clash Display', 'Space Grotesk', system-ui, -apple-system, sans-serif;
        }
      `}</style>

      {/* Layer 1: Subtle Muted Showreel Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/extracted_photos/page_16_img_02_xref641_upscaled_1620x1080.jpg"
          className="w-full h-full object-cover opacity-20 grayscale-[40%] contrast-125"
        >
          <source src="/media/showreel.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#050505]/65" />
      </div>

      {/* Layer 2: Interactive Gravity Constellation & Shockwave Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />

      {/* Layer 3: Subtle Breathing Volumetric Glow */}
      <motion.div
        animate={{
          scale: ignitionCount > 0 ? [1, 1.35, 1.05] : [1, 1.15, 1],
          opacity: ignitionCount > 0 ? [0.16, 0.32, 0.16] : [0.1, 0.18, 0.1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] rounded-full bg-[#FF2E2E] blur-[160px] pointer-events-none"
      />

      {/* Minimal Architectural Corner Coordinates */}
      <div className="hidden md:block absolute top-24 left-10 font-mono text-[11px] text-white/25 pointer-events-none">
        VNIT // NAGPUR
      </div>
      <div className="hidden md:block absolute top-24 right-10 font-mono text-[11px] text-white/25 pointer-events-none">
        {ignitionCount > 0 ? `IGNITED x${ignitionCount}` : "CLICK ANYWHERE TO SPARK"}
      </div>

      {/* Main Kinetic Centerpiece */}
      <motion.div
        style={{
          y: contentY,
          opacity: contentOpacity,
          rotateX,
          rotateY,
          transformPerspective: 1200
        }}
        className="relative z-10 max-w-6xl w-full mx-auto flex flex-col items-center text-center"
      >
        {/* Minimal Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/12 bg-black/45 backdrop-blur-md mb-10"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF2E2E] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF2E2E]" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-300">
            Feb 05–07, 2027 • Edition XIX
          </span>
        </motion.div>

        {/* Elastic Playful Typography + Clickable Ignition '27 Badge */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mb-7">
          <h1 className="hero-display flex items-center text-[clamp(2.8rem,9vw,7.4rem)] font-black leading-[0.9] tracking-[-0.04em] text-white">
            {TITLE_CHARS.map((char, idx) => (
              <span key={idx} className="inline-block overflow-hidden py-2 px-[0.5px]">
                <motion.span
                  initial={{ y: "115%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.68,
                    delay: 0.08 + idx * 0.04,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  whileHover={{
                    y: -14,
                    scale: 1.18,
                    rotate: idx % 2 === 0 ? -7 : 7,
                    color: "#FF2E2E",
                    transition: { type: "spring", stiffness: 500, damping: 14 }
                  }}
                  className="inline-block cursor-pointer will-change-transform"
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Interactive Click-to-Burst '27 Badge */}
          <motion.button
            ref={badgeRef}
            type="button"
            onClick={triggerIgnition}
            aria-label="Spark Consortium 27"
            initial={{ scale: 0.65, opacity: 0, rotate: -10 }}
            animate={{
              scale: 1,
              opacity: 1,
              rotate: ignitionCount % 2 === 0 ? 0 : [0, -8, 6, 0]
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 16,
              delay: ignitionCount === 0 ? 0.55 : 0
            }}
            whileHover={{ scale: 1.09, rotate: -4 }}
            whileTap={{ scale: 0.9, rotate: 6 }}
            className="group relative overflow-hidden px-4 sm:px-6 py-1.5 sm:py-2.5 bg-[#FF2E2E] text-black hero-display font-black text-[clamp(2.2rem,6.5vw,5.4rem)] leading-none -skew-x-12 rounded-lg cursor-pointer"
          >
            <span className="relative z-10 inline-block skew-x-12">&apos;27</span>
            <Sparkles className="w-4 h-4 text-black/70 absolute top-1.5 right-2 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        </div>

        {/* Kinetic 3D Word-Flipping Minimal Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-2 text-base sm:text-2xl text-neutral-400 font-light tracking-wide mb-11"
        >
          <span>Where</span>
          <button
            type="button"
            onClick={() => setWordIdx((prev) => (prev + 1) % FLIP_WORDS.length)}
            className="relative inline-flex items-center justify-center h-9 sm:h-10 px-3.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#FF2E2E]/60 overflow-hidden cursor-pointer transition-colors"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={FLIP_WORDS[wordIdx]}
                initial={{ y: 20, opacity: 0, rotateX: -65 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -20, opacity: 0, rotateX: 65 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="hero-display font-bold text-white"
              >
                {FLIP_WORDS[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </button>
          <span>collide.</span>
        </motion.div>

        {/* Magnetic Tactile CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.82 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#events"
            onClick={(e) => {
              if (onExploreClick) {
                e.preventDefault();
                onExploreClick();
              }
            }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black hero-display font-black text-xs uppercase tracking-[0.14em] overflow-hidden shadow-[0_0_32px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,46,46,0.55)] transition-shadow cursor-pointer"
          >
            <span className="absolute inset-0 bg-[#FF2E2E] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10 group-hover:text-white transition-colors duration-200">
              Explore Summit
            </span>
            <ArrowUpRight className="relative z-10 w-4 h-4 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
          </MagneticButton>

          <motion.button
            type="button"
            onClick={onWatchReelClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/15 bg-black/40 hover:bg-white/[0.08] hover:border-white/35 backdrop-blur-md font-mono text-xs uppercase tracking-wider text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#FF2E2E] group-hover:text-black transition-colors">
              <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
            </span>
            <span>Aftermovie</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Kinetic Vertical Scroll Line */}
      <motion.a
        href="#about"
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 group cursor-pointer"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-neutral-500 group-hover:text-white transition-colors">
          Scroll
        </span>
        <div className="relative w-[1px] h-11 bg-white/15 overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-[#FF2E2E]"
          />
        </div>
      </motion.a>
    </section>
  );
}
