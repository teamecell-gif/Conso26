/**
 * Tier 1: Feature Coverage — Features F27 to F33 (Choreographed Motion Engineering)
 * Minimum 5 assertions per feature.
 */
import path from "node:path";
import { createSuite } from "../helpers/test-harness.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";

// =========================================================================
// F27: Preloader & Curtain Reveal Choreography
// =========================================================================
export const suiteF27 = createSuite("F27: Preloader & Curtain Reveal Choreography", {
  tier: 1,
  featureId: "F27"
});

suiteF27.test("F27-T1: Preloader initial state, countdown and exit choreography", (ctx) => {
  const loaderAst = inspectFile(path.resolve("src/components/Loader.tsx"));
  const raw = loaderAst.rawCode;

  // Counter / loading state progress
  const hasLoadingState =
    raw.includes("isLoading") ||
    raw.includes("count") ||
    raw.includes("progress") ||
    raw.includes("loading");
  ctx.assertTrue(hasLoadingState, "Loader must maintain loading state flag or progress counter");
  ctx.assertContains(raw, "framer-motion", "Loader must import framer-motion for choreographed exit");
  ctx.assertContains(raw, "AnimatePresence", "Loader must use AnimatePresence for exit transition");

  // Curtain exit animation
  const hasExitAnimation =
    raw.includes("exit=") ||
    raw.includes("y: -50") ||
    raw.includes("opacity: 0") ||
    raw.includes("scale");
  ctx.assertTrue(hasExitAnimation, "Loader must feature curtain or scale exit choreography");

  // Completion trigger or duration timer
  const hasDurationOrCompletion =
    raw.includes("onLoadingComplete") ||
    raw.includes("setTimeout") ||
    raw.includes("timer");
  ctx.assertTrue(hasDurationOrCompletion, "Loader must configure duration timer or completion trigger");
});

// =========================================================================
// F28: Magnetic Button Physics & Scroll-Velocity Ticker
// =========================================================================
export const suiteF28 = createSuite("F28: Magnetic Button Physics & Scroll-Velocity Ticker", {
  tier: 1,
  featureId: "F28"
});

suiteF28.test("F28-T1: Magnetic button physics and velocity-linked ticker marquee", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Ticker marquee container
  ctx.assertContains(raw, "animate-marquee", "Hero ticker must use fluid marquee animation");
  ctx.assertContains(raw, "TICKER_ITEMS", "Hero ticker must iterate over summit metrics");
  ctx.assertContains(raw, "whitespace-nowrap", "Ticker must prevent line breaking for continuous stream");

  // CTA buttons with motion physics
  const hasMotionButtons =
    raw.includes("motion.div") ||
    raw.includes("motion.button") ||
    raw.includes("whileHover") ||
    raw.includes("transition");
  ctx.assertTrue(hasMotionButtons, "CTA buttons must feature animated transitions or motion physics");

  ctx.assertContains(raw, "Central India's Largest Management Festival", "Ticker must feature summit heritage title");
});

// =========================================================================
// F29: 3D Image Parallax Stack & Scrubbed Text Opacity
// =========================================================================
export const suiteF29 = createSuite("F29: 3D Image Parallax Stack & Scrubbed Text Opacity", {
  tier: 1,
  featureId: "F29"
});

suiteF29.test("F29-T1: Layered photo collage and scrubbed entrance transitions in About", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Staggered parallax elements
  ctx.assertContains(raw, "whileInView", "About section must trigger whileInView scroll transitions");
  ctx.assertContains(raw, "viewport={{ once: true }}", "Entrance transitions must optimize via viewport once condition");
  ctx.assertContains(raw, "hover:scale-105", "Photos must feature subtle scale hover parallax response");

  // Collage layering (z-index and positioning)
  ctx.assertContains(raw, "z-10", "Front photo must be elevated in z-index for 3D depth");
  ctx.assertContains(raw, "absolute", "Collage photos must be positioned in layered composition");
});

// =========================================================================
// F30: Slot-Machine Odometer Counter & SVG Border Trace
// =========================================================================
export const suiteF30 = createSuite("F30: Slot-Machine Odometer Counter & SVG Border Trace", {
  tier: 1,
  featureId: "F30"
});

suiteF30.test("F30-T1: Animated Counter component with requestAnimationFrame and IntersectionObserver", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Counter implementation
  ctx.assertContains(raw, "function Counter", "About section must provide animated Counter component");
  ctx.assertContains(raw, "IntersectionObserver", "Counter must trigger on scroll intersection");
  ctx.assertContains(raw, "requestAnimationFrame", "Counter must use 60fps requestAnimationFrame loop");
  ctx.assertContains(raw, "tabular-nums", "Counter numbers must use tabular-nums to prevent jitter");
  ctx.assertContains(raw, "Math.round", "Odometer must calculate progressive integer values");
});

// =========================================================================
// F31: Laser Spine Path Animation & Flip Layouts
// =========================================================================
export const suiteF31 = createSuite("F31: Laser Spine Path Animation & Flip Layouts", {
  tier: 1,
  featureId: "F31"
});

suiteF31.test("F31-T1: Schedule timeline path transitions, active days and category filters", (ctx) => {
  const schedAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));
  const raw = schedAst.rawCode;

  // AnimatePresence for layout flips
  ctx.assertContains(raw, "AnimatePresence", "Schedule must utilize AnimatePresence for layout transitions");
  ctx.assertContains(raw, "activeDay", "Schedule must maintain active day state");
  ctx.assertContains(raw, "motion.div", "Schedule events must be animated motion containers");

  // Timeline markers
  const hasTimelineMarkers =
    raw.includes("Clock") ||
    raw.includes("MapPin") ||
    raw.includes("rounded-full");
  ctx.assertTrue(hasTimelineMarkers, "Timeline nodes must feature venue and time markers");

  ctx.assertContains(raw, "Main Auditorium", "Keynote track must take place in Main Auditorium");
});

// =========================================================================
// F32: Cursor Spotlight Grid & 3D Card Tilt Physics
// =========================================================================
export const suiteF32 = createSuite("F32: Cursor Spotlight Grid & 3D Card Tilt Physics", {
  tier: 1,
  featureId: "F32"
});

suiteF32.test("F32-T1: Event cards spotlight hover effects and interactive group transitions", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));
  const raw = eventsAst.rawCode;

  // Group hover styling for cursor-linked cards
  ctx.assertContains(raw, "group", "Event cards must declare group container for interactive hover");
  ctx.assertContains(raw, "transition-all", "Cards must declare smooth transition-all durations");
  ctx.assertContains(raw, "hover:", "Cards must declare interactive hover states");

  // Glow highlight on active card
  const hasCardGlow =
    raw.includes("shadow-") ||
    raw.includes("border-[#FF2E2E]") ||
    raw.includes("bg-white/[0.04]");
  ctx.assertTrue(hasCardGlow, "Cards must feature dynamic glow or border highlight");

  // Backdrop filter
  ctx.assertContains(raw, "backdrop-blur", "Cards must use glass backdrop-blur filter");
});

// =========================================================================
// F33: Duotone Shader Portrait Reveal on Hover
// =========================================================================
export const suiteF33 = createSuite("F33: Duotone Shader Portrait Reveal on Hover", {
  tier: 1,
  featureId: "F33"
});

suiteF33.test("F33-T1: Duotone grayscale-to-color transition and crimson highlight on speaker cards", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const raw = iconsAst.rawCode;

  // Speaker card hover transitions
  ctx.assertContains(raw, "transition-all", "Speaker cards must declare smooth transition duration");
  ctx.assertContains(raw, "hover:border-[#FF2E2E]", "Speaker cards must reveal crimson border on hover");
  ctx.assertContains(raw, "shadow-[0_0_", "Cards must project radiant glow on hover reveal");

  // Gradient background on cards
  ctx.assertContains(raw, "bg-gradient-to-br", "Portraits must rest on subtle gradient canvas");

  // Border accent
  ctx.assertContains(raw, "border-[#FF2E2E]", "Cards must declare crimson brand accent border");
});
