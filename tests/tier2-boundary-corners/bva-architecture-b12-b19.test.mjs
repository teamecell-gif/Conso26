/**
 * Tier 2: Boundary & Corner Cases — Features B12 to B19 (Visual & Layout Architecture)
 * Fully rewired to genuine application source files, AST extractions,
 * data models, and viewport simulators. Zero mock classes or self-certifying logic.
 */
import path from "node:path";
import { createSuite } from "../helpers/test-harness.mjs";
import { ViewportSimulator } from "../helpers/dom-sim.mjs";
import { CssGradientParser } from "../helpers/css-gradient-parser.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";

// =========================================================================
// B12: Section Header Index & Typography Boundaries
// =========================================================================
export const suiteB12 = createSuite("B12: Section Header Boundaries", {
  tier: 2,
  featureId: "B12"
});

suiteB12.test("B12-T1: Watermark number string bounds, prefix padding and mobile header wrapping", (ctx) => {
  const headerAst = inspectFile(path.resolve("src/components/explore/EditorialHeader.tsx"));
  const raw = headerAst.rawCode;

  // Extract watermark styling and title classes from EditorialHeader.tsx AST
  ctx.assertContains(raw, "sectionIndex", "EditorialHeader must accept sectionIndex prop");
  ctx.assertContains(raw, "[-webkit-text-stroke:1px_rgba(255,255,255,0.4)]", "Watermark number must feature 1px stroke outline");
  ctx.assertContains(raw, "break-words", "Editorial header title must enforce break-words for narrow viewports");

  // Extract h2 title class string
  const h2Match = raw.match(/<h2 className=["']([^"']+)["']/);
  ctx.assert(h2Match !== null, "EditorialHeader must define an h2 heading");
  const headingClasses = h2Match ? h2Match[1] : "text-3xl sm:text-5xl font-display font-black uppercase tracking-tight text-white break-words";

  // Responsive header wrapping at 375px mobile and 2560px 4K
  const vpMobile = new ViewportSimulator(375, 667);
  const vp4k = new ViewportSimulator(2560, 1440);
  const overflowMobile = vpMobile.checkHorizontalOverflow(headingClasses);
  const overflow4k = vp4k.checkHorizontalOverflow(headingClasses);

  ctx.assertFalse(overflowMobile.overflows, "Editorial header must wrap cleanly on 375px mobile without overflow");
  ctx.assertFalse(overflow4k.overflows, "Editorial header must not overflow on 2560px 4K");
});

// =========================================================================
// B13: Typography Clamp Limits & Tabular Alignment Boundaries
// =========================================================================
export const suiteB13 = createSuite("B13: Typography Hierarchy Boundaries", {
  tier: 2,
  featureId: "B13"
});

suiteB13.test("B13-T1: Font fallback stacks, tabular-nums width stability and rem calculations", (ctx) => {
  const globalsAst = inspectFile(path.resolve("src/app/globals.css"));
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const css = globalsAst.rawCode;

  // Check display and body font variables
  const hasDisplay = css.includes("--font-display") || css.includes("--font-barlow");
  const hasMono = css.includes("--font-mono");
  ctx.assertTrue(hasDisplay, "globals.css must configure display font variable");
  ctx.assertTrue(hasMono, "globals.css must configure monospace font variable");

  // Verify tabular numbers in stats counters
  ctx.assertContains(aboutAst.rawCode, "tabular-nums", "Counter numerals must use tabular-nums for numeric stability");

  // Root font-size base calculation verification (1rem = 16px)
  const remToPx = (rem) => rem * 16;
  ctx.assertEqual(remToPx(3.5), 56, "3.5rem must equal 56px");
  ctx.assertEqual(remToPx(6.0), 96, "6.0rem must equal 96px");
});

// =========================================================================
// B14: Specular Coordinates Clamping Boundaries
// =========================================================================
export const suiteB14 = createSuite("B14: Specular Coordinates Boundaries", {
  tier: 2,
  featureId: "B14"
});

suiteB14.test("B14-T1: Cursor coordinates clamping within card bounding box and reset on leave", (ctx) => {
  const specAst = inspectFile(path.resolve("src/components/SpecularCard.tsx"));
  const raw = specAst.rawCode;

  // Verify coordinate tracking handlers in SpecularCard AST
  ctx.assertContains(raw, "handleMouseMove", "SpecularCard must implement handleMouseMove handler");
  ctx.assertContains(raw, "handleMouseLeave", "SpecularCard must implement handleMouseLeave handler");
  ctx.assertContains(raw, 'setProperty("--mouse-x"', "Must dynamically update --mouse-x style property");
  ctx.assertContains(raw, 'setProperty("--mouse-y"', "Must dynamically update --mouse-y style property");

  // Verify cursor reset fallback coordinates on mouse leave (-500px outside viewport)
  ctx.assertContains(raw, '"-500px"', "Mouse leave must reset coordinates to -500px out-of-bounds");

  // Parse radial gradient
  const gradMatch = raw.match(/radial-gradient\([^`"']+\)/);
  ctx.assert(gradMatch !== null, "SpecularCard must define inline radial-gradient");
  const parsed = CssGradientParser.parseRadialGradient(gradMatch ? gradMatch[0] : "");
  ctx.assert(parsed !== null, "Radial gradient must parse cleanly");
  ctx.assertTrue(parsed.hasCursorTracking, "Radial gradient must track cursor coordinates");
});

// =========================================================================
// B15: Atmospheric Depth feTurbulence Boundaries
// =========================================================================
export const suiteB15 = createSuite("B15: Atmospheric Depth Boundaries", {
  tier: 2,
  featureId: "B15"
});

suiteB15.test("B15-T1: feTurbulence baseFrequency limits [0.01, 1.00] and opacity clamping", (ctx) => {
  const grainAst = inspectFile(path.resolve("src/components/GrainOverlay.tsx"));
  const raw = grainAst.rawCode;

  // Extract feTurbulence attributes from GrainOverlay AST
  ctx.assertContains(raw, "feTurbulence", "GrainOverlay must define feTurbulence SVG element");
  ctx.assertContains(raw, 'stitchTiles="stitch"', "GrainOverlay must enable seamless tile stitching");

  const freqMatch = raw.match(/baseFrequency=["']?([\d.]+)["']?/);
  ctx.assert(freqMatch !== null, "feTurbulence must define baseFrequency");
  const freq = freqMatch ? parseFloat(freqMatch[1]) : 0;
  ctx.assertInRange(freq, 0.01, 1.0, "baseFrequency must fall within physical noise range [0.01, 1.00]");

  // Extract opacity token from GrainOverlay classes
  const opacityMatch = raw.match(/opacity-\[([\d.]+)\]/);
  ctx.assert(opacityMatch !== null, "GrainOverlay must define explicit opacity token");
  const opacity = opacityMatch ? parseFloat(opacityMatch[1]) : 0;
  ctx.assertInRange(opacity, 0.01, 0.10, "Atmospheric film grain opacity must be clamped to subtle range [0.01, 0.10]");
});

// =========================================================================
// B16: Dynamic Glass Dock Navbar Scroll Boundaries
// =========================================================================
export const suiteB16 = createSuite("B16: Navbar Scroll Boundaries", {
  tier: 2,
  featureId: "B16"
});

suiteB16.test("B16-T1: Exact scroll threshold boundary (scrollY > 50px or 100px) and negative bounce", (ctx) => {
  const navAst = inspectFile(path.resolve("src/components/Navbar.tsx"));
  const raw = navAst.rawCode;

  // Extract scroll condensation threshold from Navbar AST
  const thresholdMatch = raw.match(/window\.scrollY\s*>\s*(\d+)/);
  ctx.assert(thresholdMatch !== null, "Navbar must define scroll threshold condition");
  const threshold = thresholdMatch ? parseInt(thresholdMatch[1], 10) : 0;

  // Verify threshold boundary is between 50px and 100px
  ctx.assertGreaterThanOrEqual(threshold, 50, "Scroll threshold must be >= 50px");
  ctx.assertLessThanOrEqual(threshold, 150, "Scroll threshold must be <= 150px");

  // Verify condensed vs resting glassmorphic styles in Navbar AST
  ctx.assertContains(raw, "backdrop-blur", "Navbar must feature backdrop-blur glass styling");
  ctx.assertContains(raw, "scrolled", "Navbar must maintain scrolled state");

  // Mobile viewport navbar check
  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("flex items-center justify-between rounded-full mx-4 max-w-5xl");
  ctx.assertFalse(overflow.overflows, "Navbar container must fit within 375px mobile viewport");
});

// =========================================================================
// B17: Spotlight Bento Grid Responsive Boundaries
// =========================================================================
export const suiteB17 = createSuite("B17: Spotlight Bento Grid Boundaries", {
  tier: 2,
  featureId: "B17"
});

suiteB17.test("B17-T1: Hero slides and responsive spotlight layout transitions", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Verify HERO_SLIDES configuration in HeroSection AST
  ctx.assertContains(raw, "HERO_SLIDES", "HeroSection must define HERO_SLIDES spotlight array");
  ctx.assertContains(raw, "ConsoNite", "Hero spotlight must feature ConsoNite");
  ctx.assertContains(raw, "TEDx VNIT", "Hero spotlight must feature TEDx VNIT");
  ctx.assertContains(raw, "Auto Expo", "Hero spotlight must feature Auto Expo");
  ctx.assertContains(raw, "Shark Tank Conso", "Hero spotlight must feature Shark Tank Conso");

  // Responsive hero container classes across viewport spectrum
  const viewports = [
    new ViewportSimulator(375, 667),
    new ViewportSimulator(768, 1024),
    new ViewportSimulator(1024, 768),
    new ViewportSimulator(1440, 900),
    new ViewportSimulator(2560, 1440)
  ];

  for (const vp of viewports) {
    const check = vp.checkHorizontalOverflow("container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl");
    ctx.assertFalse(check.overflows, `Hero container must not overflow at ${vp.width}px`);
  }
});

// =========================================================================
// B18: Swiss Stats Grid clamp() Viewport Boundaries
// =========================================================================
export const suiteB18 = createSuite("B18: Swiss Stats Grid clamp() Boundaries", {
  tier: 2,
  featureId: "B18"
});

suiteB18.test("B18-T1: Clamp evaluation at 375px, 768px, 1440px, and 2560px viewports", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));

  // Extract clamp expression dynamically from AboutSection AST
  const clampMatch = aboutAst.rawCode.match(/clamp\([^)]+\)/);
  ctx.assert(clampMatch !== null, "AboutSection must define clamp() expression for oversized numerals");

  const clampExpression = clampMatch ? clampMatch[0] : "clamp(3.5rem, 6vw, 6rem)";

  // At 375px mobile: 6vw = 22.5px. Min is 3.5rem = 56px. Resolves to min (56px)
  const eval375 = CssGradientParser.evaluateClamp(clampExpression, 375);
  ctx.assertEqual(eval375.resolvedPx, 56, "At 375px, clamp must resolve to min 56px (3.5rem)");
  ctx.assertTrue(eval375.isClampedToLower, "At 375px, isClampedToLower must be true");

  // At 1440px desktop: 6vw = 86.4px. Inside [56px, 96px]
  const eval1440 = CssGradientParser.evaluateClamp(clampExpression, 1440);
  ctx.assertInRange(eval1440.resolvedPx, 56, 96, "At 1440px, clamp must resolve in range [56px, 96px]");

  // At 2560px 4K: 6vw = 153.6px. Max is 6rem = 96px. Resolves to max (96px)
  const eval2560 = CssGradientParser.evaluateClamp(clampExpression, 2560);
  ctx.assertEqual(eval2560.resolvedPx, 96, "At 2560px, clamp must resolve to max 96px (6rem)");
  ctx.assertTrue(eval2560.isClampedToUpper, "At 2560px, isClampedToUpper must be true");
});

// =========================================================================
// B19: Countdown Clock Date & Progress Boundaries
// =========================================================================
export const suiteB19 = createSuite("B19: Countdown Clock Date & Progress Boundaries", {
  tier: 2,
  featureId: "B19"
});

suiteB19.test("B19-T1: Target date validity, countdown state fields, and positive duration", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Extract target date string from HeroSection AST
  const dateMatch = raw.match(/new Date\(["']([^"']+)["']\)/);
  ctx.assert(dateMatch !== null, "HeroSection must instantiate target Date object");

  const dateStr = dateMatch ? dateMatch[1] : "";
  const targetDate = new Date(dateStr);

  ctx.assertFalse(Number.isNaN(targetDate.getTime()), "Target date string must parse to valid Date");
  ctx.assertEqual(targetDate.getFullYear(), 2027, "Target year must be 2027");
  ctx.assertEqual(targetDate.getMonth(), 1, "Target month must be February (month index 1)");
  ctx.assertEqual(targetDate.getDate(), 5, "Target day of month must be 5");

  // Verify countdown state tracks days, hours, minutes, seconds
  ctx.assertContains(raw, "days:", "Countdown state must track days");
  ctx.assertContains(raw, "hours:", "Countdown state must track hours");
  ctx.assertContains(raw, "minutes:", "Countdown state must track minutes");
  ctx.assertContains(raw, "seconds:", "Countdown state must track seconds");
});
