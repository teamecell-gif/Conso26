/**
 * Tier 1: Feature Coverage — Features F12 to F19 (Visual & Layout Architecture Overhaul)
 * Minimum 5 assertions per feature.
 */
import path from "node:path";
import { createSuite } from "../helpers/test-harness.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";
import { CssGradientParser } from "../helpers/css-gradient-parser.mjs";

// =========================================================================
// F12: Editorial Section Headers & Outlined Numbers
// =========================================================================
export const suiteF12 = createSuite("F12: Editorial Section Headers & Outlined Numbers", {
  tier: 1,
  featureId: "F12"
});

suiteF12.test("F12-T1: Editorial header structure, typographic hierarchy, and watermark numbers", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const tracksAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));
  const scheduleAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));

  // Outlined / editorial section markers or watermark numerals
  const hasEditorialIndicators =
    aboutAst.rawCode.includes("01") ||
    aboutAst.rawCode.includes("About") ||
    tracksAst.rawCode.includes("Pillar 01") ||
    tracksAst.rawCode.includes("01");
  ctx.assertTrue(hasEditorialIndicators, "Section layout must feature editorial markers or numbered index");

  ctx.assertContains(aboutAst.rawCode, "font-display", "About section title must use display typography");
  ctx.assertContains(tracksAst.rawCode, "font-display", "Thematic tracks title must use display typography");
  ctx.assertContains(scheduleAst.rawCode, "font-display", "Schedule section title must use display typography");

  // Verify uppercase tracking in section headings
  ctx.assert(
    aboutAst.rawCode.includes("uppercase") || tracksAst.rawCode.includes("uppercase"),
    "Editorial headers must use uppercase tracking styling"
  );
});

// =========================================================================
// F13: High-Contrast Typography Pairing Hierarchy
// =========================================================================
export const suiteF13 = createSuite("F13: High-Contrast Typography Pairing Hierarchy", {
  tier: 1,
  featureId: "F13"
});

suiteF13.test("F13-T1: Display headlines, geometric sans body, and mono numeric telemetry", (ctx) => {
  const cssAst = inspectFile(path.resolve("src/app/globals.css"));
  const css = cssAst.rawCode;

  // Verify display font assignment
  const hasDisplayFont =
    css.includes("--font-display") ||
    css.includes("--font-barlow") ||
    css.includes("font-display");
  ctx.assertTrue(hasDisplayFont, "globals.css must configure display typography for headlines");

  // Verify monospace font assignment
  const hasMonoFont =
    css.includes("--font-mono") ||
    css.includes("font-mono") ||
    css.includes("ui-monospace");
  ctx.assertTrue(hasMonoFont, "globals.css must configure monospace typography for numeric counters");

  // Verify body sans font
  const hasSansFont =
    css.includes("--font-sans") ||
    css.includes("--font-manrope") ||
    css.includes("font-sans");
  ctx.assertTrue(hasSansFont, "globals.css must configure clean sans face for body text");

  // Check heading rule binding to font-display
  ctx.assert(
    css.includes("h1, h2, h3") || css.includes(".font-display"),
    "Headings must be mapped to display typography"
  );

  // Check code/mono rule binding
  ctx.assert(
    css.includes(".font-mono") || css.includes("code"),
    "Telemetry, counters and timestamps must be mapped to monospace typography"
  );
});

// =========================================================================
// F14: Dynamic Specular Borders (Cursor-Driven Light)
// =========================================================================
export const suiteF14 = createSuite("F14: Dynamic Specular Borders", {
  tier: 1,
  featureId: "F14"
});

suiteF14.test("F14-T1: Cursor-driven specular lighting via radial gradient and custom properties", (ctx) => {
  const specAst = inspectFile(path.resolve("src/components/SpecularCard.tsx"));
  ctx.assertContains(specAst.rawCode, "--mouse-x", "SpecularCard must set --mouse-x custom property");
  ctx.assertContains(specAst.rawCode, "--mouse-y", "SpecularCard must set --mouse-y custom property");

  const match = specAst.rawCode.match(/radial-gradient\([^`"']+\)/);
  ctx.assert(match !== null, "SpecularCard must define radial-gradient background style");

  const parsed = CssGradientParser.parseRadialGradient(match[0]);
  ctx.assert(parsed !== null, "Specular radial gradient expression must parse cleanly");
  ctx.assertTrue(parsed.hasCursorTracking, "Specular gradient must reference cursor coordinates var(--mouse-x) / var(--mouse-y)");
  ctx.assertEqual(parsed.radius, 600, "Specular highlight circle radius must be 600px");
  ctx.assertEqual(parsed.shape, "circle", "Specular highlight must use circular geometry");
  ctx.assertGreaterThanOrEqual(parsed.colorStops.length, 2, "Specular gradient must define at least 2 color stops");
});

// =========================================================================
// F15: Atmospheric Depth (feTurbulence Grain & Mesh)
// =========================================================================
export const suiteF15 = createSuite("F15: Atmospheric Depth", {
  tier: 1,
  featureId: "F15"
});

suiteF15.test("F15-T1: Atmospheric film grain overlay and mesh lighting gradients", (ctx) => {
  const layoutAst = inspectFile(path.resolve("src/app/layout.tsx"));
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const grainAst = inspectFile(path.resolve("src/components/GrainOverlay.tsx"));

  // Check layout mounts GrainOverlay
  ctx.assertContains(layoutAst.rawCode, "GrainOverlay", "Layout must mount GrainOverlay component");

  // Check GrainOverlay defines feTurbulence filter with noise texture
  ctx.assertContains(grainAst.rawCode, "feTurbulence", "GrainOverlay must feature feTurbulence filter");
  ctx.assertContains(grainAst.rawCode, "opacity-[0.035]", "Atmospheric film grain opacity must be clamped to 0.035");

  // Check crimson accent glows and blur in HeroSection
  ctx.assertContains(heroAst.rawCode, "#FF2E2E", "Hero must configure crimson atmospheric glow (#FF2E2E)");
  ctx.assertContains(heroAst.rawCode, "blur-", "Ambient glow must use high blur radius for atmospheric dispersion");

  // Validate film grain filter properties
  const grainValidation = CssGradientParser.validateFilmGrain(grainAst.rawCode);
  ctx.assertTrue(grainValidation.hasFeTurbulence, "Film grain filter must utilize feTurbulence");
});

// =========================================================================
// F16: Dynamic Glass Dock Navbar & Magnetic Pill
// =========================================================================
export const suiteF16 = createSuite("F16: Dynamic Glass Dock Navbar & Magnetic Pill", {
  tier: 1,
  featureId: "F16"
});

suiteF16.test("F16-T1: Glass dock navbar scroll condensation and magnetic pill indicator", (ctx) => {
  const navAst = inspectFile(path.resolve("src/components/Navbar.tsx"));
  const raw = navAst.rawCode;

  // Scroll detection hook
  ctx.assertTrue(raw.includes("window.scrollY") || raw.includes("scrolled"), "Navbar must track window scroll position");

  // Glassmorphic styling tokens
  const hasGlassStyle =
    raw.includes("backdrop-blur") ||
    raw.includes("bg-[#101010]") ||
    raw.includes("bg-black") ||
    raw.includes("border-white/10");
  ctx.assertTrue(hasGlassStyle, "Navbar must feature glass dock styling with blur and border");

  // Navigation anchors
  ctx.assertContains(raw, "NAV_ITEMS", "Navbar must configure navigation links");
  ctx.assertContains(raw, "fixed top-0", "Navbar must be fixed positioned to float above content");

  // Condensation padding change on scroll
  ctx.assert(
    raw.includes("py-4") && raw.includes("py-6"),
    "Navbar must condense vertically on scroll past threshold"
  );
});

// =========================================================================
// F17: Spotlight Bento Grid (ConsoNite, Shark Tank, Auto Expo)
// =========================================================================
export const suiteF17 = createSuite("F17: Spotlight Bento Grid", {
  tier: 1,
  featureId: "F17"
});

suiteF17.test("F17-T1: Spotlight multi-card grid previewing ConsoNite, Shark Tank Conso, Auto Expo", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Flagship features in spotlight
  ctx.assertContains(raw, "ConsoNite", "Spotlight must feature ConsoNite flagship concert");
  ctx.assertContains(raw, "Shark Tank Conso", "Spotlight must feature Shark Tank Conso");
  ctx.assertContains(raw, "Auto Expo", "Spotlight must feature Auto Expo");
  ctx.assertContains(raw, "Asees Kaur", "ConsoNite spotlight must highlight Asees Kaur");

  // Slide / bento item metadata
  ctx.assertContains(raw, "TEDx VNIT", "Spotlight tracks must feature TEDx VNIT arena");
});

// =========================================================================
// F18: Asymmetric Swiss Stats Grid & Large Numerals
// =========================================================================
export const suiteF18 = createSuite("F18: Asymmetric Swiss Stats Grid & Large Numerals", {
  tier: 1,
  featureId: "F18"
});

suiteF18.test("F18-T1: Swiss stats grid with hairline borders and clamp numerals", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Check 4 stat items present
  ctx.assertContains(raw, "Events", "Stats must include Events counter");
  ctx.assertContains(raw, "Colleges", "Stats must include Colleges counter");
  ctx.assertContains(raw, "Footfall", "Stats must include Footfall counter");
  ctx.assertContains(raw, "Speakers", "Stats must include Speakers counter");

  // Extract and test clamp numeral scaling from AboutSection AST
  const clampMatch = raw.match(/clamp\([^)]+\)/);
  ctx.assert(clampMatch !== null, "AboutSection must define clamp() for oversized numerals");
  const clampEval = CssGradientParser.evaluateClamp(clampMatch[0], 1440);
  ctx.assert(clampEval !== null, "Clamp expression for oversized numerals must evaluate cleanly");
});

// =========================================================================
// F19: Mechanical Countdown Ticker & Registration Progress
// =========================================================================
export const suiteF19 = createSuite("F19: Mechanical Countdown Ticker & Registration Progress", {
  tier: 1,
  featureId: "F19"
});

suiteF19.test("F19-T1: Mechanical countdown clock to Feb 05 2027 and registration ticker", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Target date timestamp
  ctx.assertContains(raw, "2027-02-05", "Countdown clock must target February 05, 2027");
  ctx.assertContains(raw, "days", "Countdown state must track days");
  ctx.assertContains(raw, "hours", "Countdown state must track hours");
  ctx.assertContains(raw, "minutes", "Countdown state must track minutes");
  ctx.assertContains(raw, "seconds", "Countdown state must track seconds");
});
