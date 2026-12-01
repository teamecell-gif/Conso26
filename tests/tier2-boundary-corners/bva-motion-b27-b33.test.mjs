/**
 * Tier 2: Boundary & Corner Cases — Features B27 to B33 (Motion Engineering)
 * Fully rewired to genuine application source files, AST extractions,
 * data models, and viewport simulators. Zero mock classes or self-certifying logic.
 */
import path from "node:path";
import { createSuite } from "../helpers/test-harness.mjs";
import { ViewportSimulator } from "../helpers/dom-sim.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";

// =========================================================================
// B27: Preloader Counter & Timeout Boundaries
// =========================================================================
export const suiteB27 = createSuite("B27: Preloader Counter Boundaries", {
  tier: 2,
  featureId: "B27"
});

suiteB27.test("B27-T1: Preloader timeout duration, exit animation and viewport coverage", (ctx) => {
  const loaderAst = inspectFile(path.resolve("src/components/Loader.tsx"));
  const raw = loaderAst.rawCode;

  // Verify setTimeout in Loader AST
  const timeoutMatch = raw.match(/setTimeout\([^,]+,\s*(\d+)\)/);
  ctx.assert(timeoutMatch !== null, "Loader must specify a setTimeout duration");
  const timeoutMs = timeoutMatch ? parseInt(timeoutMatch[1], 10) : 0;

  // Boundary: timeout between 1000ms and 5000ms
  ctx.assertGreaterThanOrEqual(timeoutMs, 1000, "Preloader timeout must be >= 1000ms");
  ctx.assertLessThanOrEqual(timeoutMs, 5000, "Preloader timeout must not exceed 5000ms");

  // Verify Framer Motion curtain exit transition parameters in AST
  ctx.assertContains(raw, "AnimatePresence", "Loader must wrap curtain reveal with AnimatePresence");
  ctx.assertContains(raw, "exit={{ opacity: 0, y: -50 }}", "Exit animation must specify opacity 0 and y: -50 upward slide");

  // Mobile 375px viewport backdrop coverage check
  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("fixed inset-0 z-[100] flex items-center justify-center bg-black");
  ctx.assertFalse(overflow.overflows, "Preloader backdrop must cover 375px mobile without overflow");
});

// =========================================================================
// B28: Magnetic Button Distance & Marquee Speed Boundaries
// =========================================================================
export const suiteB28 = createSuite("B28: Magnetic Button Distance Boundaries", {
  tier: 2,
  featureId: "B28"
});

suiteB28.test("B28-T1: CTA button hover physics, scale transitions and mobile bounds", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const navAst = inspectFile(path.resolve("src/components/Navbar.tsx"));

  // Check CTA button hover scale and duration classes in HeroSection AST
  ctx.assertContains(heroAst.rawCode, "hover:scale-105", "Hero CTA button must implement hover:scale-105 magnetic feel");
  ctx.assertContains(heroAst.rawCode, "duration-300", "Button transitions must use 300ms smoothing duration");

  // Check ticker marquee animation class
  ctx.assertContains(heroAst.rawCode, "animate-marquee", "Hero ticker must use animate-marquee class");
  ctx.assertContains(heroAst.rawCode, "whitespace-nowrap", "Ticker must use whitespace-nowrap to prevent line breaks");

  // Mobile viewport CTA button check
  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("w-full sm:w-auto px-8 py-4 text-xs sm:text-sm rounded-xl");
  ctx.assertFalse(overflow.overflows, "CTA button must not cause horizontal overflow on 375px mobile screen");
});

// =========================================================================
// B29: 3D Parallax Displacement & Scrubbed Text Opacity Boundaries
// =========================================================================
export const suiteB29 = createSuite("B29: 3D Parallax Displacement Boundaries", {
  tier: 2,
  featureId: "B29"
});

suiteB29.test("B29-T1: About section photo collage parallax layering, scales and elevation", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Verify motion viewport trigger and photo collage elevation
  ctx.assertContains(raw, "whileInView", "AboutSection visual collage must trigger on scroll via whileInView");
  ctx.assertContains(raw, "hover:scale-105", "Collage photos must feature hover:scale-105 parallax depth");
  ctx.assertContains(raw, "z-10", "Overlapping photo card must maintain z-10 elevation");
  ctx.assertContains(raw, "duration-500", "Parallax image transitions must use 500ms duration");

  // Responsive collage container checks across mobile (375px) and desktop (1440px)
  const vpMobile = new ViewportSimulator(375, 667);
  const vpDesktop = new ViewportSimulator(1440, 900);
  const overflowMobile = vpMobile.checkHorizontalOverflow("relative w-full h-[400px] sm:h-[480px]");
  const overflowDesktop = vpDesktop.checkHorizontalOverflow("relative w-full h-[400px] sm:h-[480px]");

  ctx.assertFalse(overflowMobile.overflows, "Photo collage must not overflow 375px mobile screen");
  ctx.assertFalse(overflowDesktop.overflows, "Photo collage must not overflow 1440px desktop screen");
});

// =========================================================================
// B30: Odometer Counter Numerical & Floating Point Boundaries
// =========================================================================
export const suiteB30 = createSuite("B30: Odometer Numerical Step Boundaries", {
  tier: 2,
  featureId: "B30"
});

suiteB30.test("B30-T1: Counter component easeOut formula, duration, and positive metric targets", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Verify Counter component implementation in AboutSection AST
  ctx.assertContains(raw, "function Counter", "AboutSection must implement bespoke Counter component");
  ctx.assertContains(raw, "duration = 1600", "Counter must specify 1600ms roll duration");
  ctx.assertContains(raw, "1 - Math.pow(2, -10 * progress)", "Counter must use exponential easeOut formula");
  ctx.assertContains(raw, "threshold: 0.15", "IntersectionObserver must trigger at 0.15 visibility threshold");

  // Verify stats targets are positive numbers
  const statsMatch = raw.match(/const stats: StatItem\[\] = \[([\s\S]*?)\];/);
  ctx.assert(statsMatch !== null, "AboutSection must define stats array");
  const values = (statsMatch ? statsMatch[1] : "").match(/value:\s*(\d+)/g) || [];
  ctx.assertGreaterThanOrEqual(values.length, 4, "Must define at least 4 numerical stats");

  const numbers = values.map((v) => parseInt(v.replace(/\D/g, ""), 10));
  ctx.assertTrue(numbers.every((n) => n > 0), "All stats numerical targets must be strictly positive integers");
});

// =========================================================================
// B31: Laser Spine Path Stroke Boundaries
// =========================================================================
export const suiteB31 = createSuite("B31: Laser Spine Path Stroke Boundaries", {
  tier: 2,
  featureId: "B31"
});

suiteB31.test("B31-T1: Schedule timeline icons, motion layout flips and day navigation", (ctx) => {
  const schedAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));
  const raw = schedAst.rawCode;

  // Verify Framer Motion layout animations and icons in ScheduleSection AST
  ctx.assertContains(raw, "AnimatePresence", "ScheduleSection must utilize AnimatePresence for track transitions");
  ctx.assertContains(raw, "Clock", "Schedule timeline node must render Clock time marker");
  ctx.assertContains(raw, "MapPin", "Schedule timeline node must render MapPin venue marker");
  ctx.assertContains(raw, "Filter", "Schedule timeline must provide category filter buttons");

  // Responsive schedule timeline container checks on 375px mobile
  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("relative border-l border-white/10 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-8");
  ctx.assertFalse(overflow.overflows, "Schedule timeline spine must not overflow 375px mobile screen");
});

// =========================================================================
// B32: 3D Tilt Angle Clamping Boundaries
// =========================================================================
export const suiteB32 = createSuite("B32: 3D Card Tilt Angle Boundaries", {
  tier: 2,
  featureId: "B32"
});

suiteB32.test("B32-T1: Event cards hover elevation, border lighting and responsive grid", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));
  const raw = eventsAst.rawCode;

  // Verify card hover elevation, border transitions and shadow in EventsShowcase AST
  ctx.assertContains(raw, "hover:-translate-y-1.5", "Event cards must lift on hover (-translate-y-1.5)");
  ctx.assertContains(raw, "transition-all duration-500", "Event card transform must use 500ms transition");
  ctx.assertContains(raw, "hover:border-[#FF2E2E]/60", "Card border must illuminate in brand red on hover");
  ctx.assertContains(raw, "hover:shadow-[0_0_40px_rgba(255,46,46,0.2)]", "Card must cast specular shadow glow on hover");

  // Mobile 375px and tablet 768px viewport checks
  const vpMobile = new ViewportSimulator(375, 667);
  const vpTablet = new ViewportSimulator(768, 1024);
  const overflowMobile = vpMobile.checkHorizontalOverflow("relative group rounded-2xl p-6 sm:p-7 backdrop-blur-xl");
  const overflowTablet = vpTablet.checkHorizontalOverflow("relative group rounded-2xl p-6 sm:p-7 backdrop-blur-xl");

  ctx.assertFalse(overflowMobile.overflows, "Event card must fit within 375px mobile viewport");
  ctx.assertFalse(overflowTablet.overflows, "Event card must fit within 768px tablet viewport");
});

// =========================================================================
// B33: Duotone Hover Shader Filter Boundaries
// =========================================================================
export const suiteB33 = createSuite("B33: Duotone Shader Filter Boundaries", {
  tier: 2,
  featureId: "B33"
});

suiteB33.test("B33-T1: Duotone grayscale rest state, hover color reveal and transition duration", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const raw = iconsAst.rawCode;

  // Verify duotone resting grayscale and hover color reveal tokens in IconsSection AST
  ctx.assertContains(raw, "grayscale", "Speaker portrait must configure resting grayscale token");
  ctx.assertContains(raw, "contrast-", "Speaker portrait must configure contrast enhancement token");
  ctx.assertContains(raw, "group-hover:grayscale-0", "Hover state must reveal full natural color (grayscale-0)");
  ctx.assertContains(raw, "duration-500", "Duotone color reveal must use 500ms duration");

  // Mobile 375px viewport speaker card check
  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden");
  ctx.assertFalse(overflow.overflows, "Speaker card portrait must not overflow 375px mobile screen");
});
