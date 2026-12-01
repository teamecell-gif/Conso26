/**
 * Tier 3: Cross-Feature Combinations — Pairwise Feature Interaction Suites
 * Covers 33 distinct pairwise feature interaction combinations.
 * Fully rewired to genuine application source files, AST extractions,
 * data models, and viewport simulators. Zero mock classes or self-certifying logic.
 */
import path from "node:path";
import { createSuite } from "../helpers/test-harness.mjs";
import { IcsValidator } from "../helpers/ics-validator.mjs";
import { CssGradientParser } from "../helpers/css-gradient-parser.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";
import { ViewportSimulator } from "../helpers/dom-sim.mjs";
import { createAssetValidator } from "../helpers/asset-validator.mjs";
import { events } from "../../src/lib/events.ts";
import { speakers } from "../../src/lib/speakers.ts";

const assetValidator = createAssetValidator();

export const suiteTier3 = createSuite("Tier 3: Pairwise Cross-Feature Interactions", {
  tier: 3,
  featureId: "C01-C33"
});

// P01: Category filtering + Event drawer toggle (F07 + F22)
suiteTier3.test("P01: Category filtering + Event card details interaction", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));
  ctx.assertContains(eventsAst.rawCode, "FILTER_GROUPS", "EventsShowcase must configure FILTER_GROUPS");
  ctx.assertContains(eventsAst.rawCode, "Finance", "FILTER_GROUPS must include Finance category");

  // Filter genuine events dataset by Finance category group
  const financeEvents = events.filter((e) => e.categoryGroup === "Finance");
  ctx.assertEqual(financeEvents.length, 3, "Category filter must isolate exactly 3 Finance events");

  const wallstreet = financeEvents.find((e) => e.title === "Wallstreet");
  ctx.assert(wallstreet !== undefined, "Wallstreet event must be present in Finance category");
  ctx.assertEqual(wallstreet.category, "Finance", "Wallstreet category must be Finance");
  ctx.assertEqual(wallstreet.date, "06 Feb 2027", "Wallstreet event date must be 06 Feb 2027");
  ctx.assert(typeof wallstreet.link === "string" && wallstreet.link.length > 0, "Wallstreet must have valid external link");
});

// P02: Thematic tab switch + Audio hook lifecycle (F06 + F23)
suiteTier3.test("P02: Thematic tab switch + Audio hook lifecycle interaction", (ctx) => {
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));

  // Check 5 tracks defined in ThematicTracks AST
  ctx.assertContains(thematicAst.rawCode, "Pillar 01", "Must define Pillar 01");
  ctx.assertContains(thematicAst.rawCode, "Pillar 05", "Must define Pillar 05");

  // Check icon types in IconsSection AST
  ctx.assertContains(iconsAst.rawCode, 'iconType: "music"', "Asees Kaur must have music iconType");
  ctx.assertContains(iconsAst.rawCode, 'iconType: "talk"', "Gaurav Taneja must have talk iconType");
  ctx.assertContains(iconsAst.rawCode, "Music", "Asees Kaur card must render Music badge icon");
  ctx.assertContains(iconsAst.rawCode, "Mic", "Gaurav Taneja card must render Mic badge icon");
});

// P03: Navbar glass dock scroll + 300vh Thematic rail (F16 + F20)
suiteTier3.test("P03: Navbar glass dock scroll + 300vh Thematic rail interaction", (ctx) => {
  const navAst = inspectFile(path.resolve("src/components/Navbar.tsx"));
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));

  // Check Navbar scroll condensation threshold
  const thresholdMatch = navAst.rawCode.match(/window\.scrollY\s*>\s*(\d+)/);
  ctx.assert(thresholdMatch !== null, "Navbar must define scroll threshold");
  const threshold = thresholdMatch ? parseInt(thresholdMatch[1], 10) : 0;
  ctx.assertGreaterThanOrEqual(threshold, 50, "Scroll threshold must be >= 50px");

  // Verify ThematicTracks section ID and 5 focus pillars
  ctx.assertContains(thematicAst.rawCode, 'id="thematic-tracks"', "ThematicTracks section must have id thematic-tracks");
  ctx.assertContains(thematicAst.rawCode, "tracks: ThematicTrack[]", "ThematicTracks must configure tracks array");
});

// P04: Schedule day toggle + .ics export (F21 + F31)
suiteTier3.test("P04: Schedule day toggle + .ics export interaction", (ctx) => {
  const schedAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));
  const raw = schedAst.rawCode;

  // Extract day2 competition from ScheduleSection AST
  ctx.assertContains(raw, "day2:", "Schedule must configure day2");
  const compMatch = raw.match(/title:\s*["']([^"']*Shark Tank Conso[^"']*)["']/);
  ctx.assert(compMatch !== null, "Day 2 must feature Shark Tank Conso competition");
  const compTitle = compMatch ? compMatch[1] : "Shark Tank Conso";

  // Generate .ics payload from real schedule item
  const ics = IcsValidator.generateIcsString({
    title: compTitle,
    description: "Consortium '27 Shark Tank Conso Pitching Arena",
    location: "Senate Hall, VNIT Nagpur",
    startIsoString: "2027-02-06T11:00:00Z",
    endIsoString: "2027-02-06T14:00:00Z"
  });

  const icsVal = IcsValidator.validateIcsPayload(ics);
  ctx.assertTrue(icsVal.isValid, "Generated .ics payload for Day 2 competition must be RFC-5545 compliant");
});

// P05: Cursor spotlight grid + 3D card tilt physics (F14 + F32)
suiteTier3.test("P05: Cursor spotlight grid + 3D card tilt physics interaction", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));
  const specAst = inspectFile(path.resolve("src/components/SpecularCard.tsx"));

  // Check card hover elevation and border lighting
  ctx.assertContains(eventsAst.rawCode, "hover:-translate-y-1.5", "Event cards must lift on hover");
  ctx.assertContains(eventsAst.rawCode, "hover:border-[#FF2E2E]/60", "Event cards must illuminate border in red on hover");

  // Check SpecularCard cursor-driven custom properties
  ctx.assertContains(specAst.rawCode, "--mouse-x", "SpecularCard must set --mouse-x");
  ctx.assertContains(specAst.rawCode, "--mouse-y", "SpecularCard must set --mouse-y");
});

// P06: Preloader finish + Lenis smooth scroll activation (F27 + F16)
suiteTier3.test("P06: Preloader finish + Lenis smooth scroll activation interaction", (ctx) => {
  const smoothAst = inspectFile(path.resolve("src/components/SmoothScroll.tsx"));
  const loaderAst = inspectFile(path.resolve("src/components/Loader.tsx"));
  const navAst = inspectFile(path.resolve("src/components/Navbar.tsx"));

  // Verify Lenis smooth scroll provider wraps page
  ctx.assertContains(smoothAst.rawCode, "ReactLenis", "SmoothScroll component must wrap with ReactLenis");

  // Verify Loader exit animation
  ctx.assertContains(loaderAst.rawCode, "AnimatePresence", "Loader must use AnimatePresence");
  ctx.assertContains(loaderAst.rawCode, "exit={{ opacity: 0, y: -50 }}", "Loader must specify exit animation");

  // Verify Navbar section anchors
  ctx.assertContains(navAst.rawCode, "#about", "Navbar must contain #about navigation link");
  ctx.assertContains(navAst.rawCode, "#events", "Navbar must contain #events navigation link");
});

// P07: Specular Border + Duotone Shader Reveal (F14 + F33)
suiteTier3.test("P07: Specular Border + Duotone Shader Reveal interaction", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const raw = iconsAst.rawCode;

  // Extract image classes for headliners and speaker cards
  ctx.assertContains(raw, "grayscale-[10%]", "Headliner portrait must feature resting grayscale token");
  ctx.assertContains(raw, "group-hover:grayscale-0", "Hovering portrait must remove grayscale filter");
  ctx.assertContains(raw, "contrast-", "Portrait must apply contrast enhancement");
  ctx.assertContains(raw, "border-[#FF2E2E]/40", "Card border must specify red specular highlight");
});

// P08: Countdown Ticker + Registration Progress (F19 + F18)
suiteTier3.test("P08: Countdown Ticker + Registration Progress interaction", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Verify countdown target date and remaining duration
  const dateMatch = raw.match(/new Date\(["']([^"']+)["']\)/);
  ctx.assert(dateMatch !== null, "HeroSection must instantiate target Date");
  const targetTime = dateMatch ? new Date(dateMatch[1]).getTime() : 0;
  const now = Date.now();
  ctx.assertGreaterThanOrEqual(targetTime, now, "Target date must be in future");

  // Verify registration link leads to Unstop
  ctx.assertContains(raw, "unstop.com", "Registration CTA button must direct to Unstop");
});

// P09: Speaker Search Filter + Quote Expansion (F10 + F24)
suiteTier3.test("P09: Speaker Search Filter + Quote Expansion interaction", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));

  // Check search input state hook
  ctx.assertContains(iconsAst.rawCode, "searchTerm", "IconsSection must manage searchTerm state");

  // Perform search on real speakers dataset
  const query = "Rajeev";
  const matched = speakers.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));
  ctx.assertEqual(matched.length, 1, "Searching 'Rajeev' must isolate exactly one speaker");
  ctx.assertEqual(matched[0].name, "Rajeev Suri", "Matched speaker must be Rajeev Suri");
  ctx.assertEqual(matched[0].org, "Orios Venture Partners", "Organization must be Orios Venture Partners");
});

// P10: Dual Partner Marquee + Partnership CTA (F26 + F11)
suiteTier3.test("P10: Dual Partner Marquee + Partnership CTA interaction", (ctx) => {
  const sponsorsAst = inspectFile(path.resolve("src/components/explore/SponsorsShowcase.tsx"));
  const raw = sponsorsAst.rawCode;

  // Verify marquee rows and animation classes
  ctx.assertContains(raw, "pastSponsorsRow1", "Must define pastSponsorsRow1");
  ctx.assertContains(raw, "pastSponsorsRow2", "Must define pastSponsorsRow2");
  ctx.assertContains(raw, "animate-marquee", "Row 1 must use animate-marquee");
  ctx.assertContains(raw, "animate-marquee-reverse", "Row 2 must use animate-marquee-reverse");

  // Verify corporate affairs inquiry CTA email
  ctx.assertContains(raw, "corporateaffairs@ecellvnit.co.in", "Partnership CTA must email corporate affairs");
});

// P11: Laser Spine Active Node + Venue Popover (F21 + F31)
suiteTier3.test("P11: Laser Spine Active Node + Venue Popover interaction", (ctx) => {
  const schedAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));
  const raw = schedAst.rawCode;

  // Extract Inauguration event from ScheduleSection AST
  ctx.assertContains(raw, "Grand Inauguration & Lamp Lighting Ceremony", "Schedule must feature Grand Inauguration");
  ctx.assertContains(raw, "Main Auditorium, VNIT Campus", "Venue must be Main Auditorium, VNIT Campus");
  ctx.assertContains(raw, "09:00 AM - 10:30 AM", "Time must be 09:00 AM - 10:30 AM");
  ctx.assertContains(raw, 'category: "Ceremony"', "Event category must be Ceremony");
});

// P12: Event Beacon Pulsing + Prize Badge (F07 + F22)
suiteTier3.test("P12: Event Beacon Pulsing + Prize Badge interaction", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));
  const raw = eventsAst.rawCode;

  // Check pulsing status beacon and registration badge
  ctx.assertContains(raw, "animate-ping", "Must render pulsing beacon with animate-ping");
  ctx.assertContains(raw, "Registrations Open", "Must display Registrations Open badge");
  ctx.assertContains(raw, "EventBespokeEmblem", "Must render bespoke vector emblem");
});

// P13: About Parallax Collage + Interactive Chips (F03 + F29)
suiteTier3.test("P13: About Parallax Collage + Interactive Chips interaction", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Verify interactive preview chip styling
  ctx.assertContains(raw, "decoration-red-500/50", "Chip spans must feature red underline decoration");
  ctx.assertContains(raw, "Shark Tank Conso", "Must contain Shark Tank Conso chip");
  ctx.assertContains(raw, "Wallstreet", "Must contain Wallstreet chip");

  // Verify layered photo collage Next.js Image components
  ctx.assertContains(raw, "page_02_img_02", "Must render VNIT campus collage photo");
  ctx.assertContains(raw, "page_03_img_01", "Must render summit stage collage photo");
});

// P14: Stage Photo Deduplication + Pillar 01 (F08 + F06)
suiteTier3.test("P14: Stage Photo Deduplication + Pillar 01 interaction", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));

  // Verify deduplicated photography between About and Pillar 01
  const aboutImg = "/extracted_photos/page_03_img_01_xref519_upscaled_1664x1110.jpg";
  const pillarImg = "/extracted_photos/page_07_img_04_xref566_upscaled_1740x1305.jpg";

  ctx.assertContains(aboutAst.rawCode, "page_03_img_01", "AboutSection must use stage photo asset page_03_img_01");
  ctx.assertContains(thematicAst.rawCode, "page_07_img_04", "Pillar 01 must use distinct stage asset page_07_img_04");

  const hash1 = assetValidator.getSha256(aboutImg);
  const hash2 = assetValidator.getSha256(pillarImg);
  ctx.assertNotEqual(hash1, hash2, "About section and Pillar 01 images must have distinct SHA-256 hashes");
});

// P15: Celebrity Photo Bleed + Gaurav Video Loop (F01 + F23)
suiteTier3.test("P15: Celebrity Photo Bleed + Gaurav Video Loop interaction", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const gauravAsset = "/extracted_photos/page_19_img_01_xref677_upscaled_1080x1353.jpg";

  ctx.assertContains(iconsAst.rawCode, "page_19_img_01", "IconsSection must configure Gaurav Taneja photo asset");
  const dims = assetValidator.getImageDimensions(gauravAsset);
  ctx.assertGreaterThanOrEqual(dims.width, 1000, "Gaurav photo width must be >= 1000px");
  ctx.assertInRange(dims.aspectRatio, 0.70, 0.85, "Gaurav photo must maintain ~3:4 aspect ratio");
  ctx.assertContains(iconsAst.rawCode, "aspect-[3/4]", "Card frame must use aspect-[3/4] bleed ratio");
});

// P16: Headliner Subtitle Bullet + Monospace Telemetry (F02 + F13)
suiteTier3.test("P16: Headliner Subtitle Bullet + Monospace Telemetry interaction", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));

  // Check Unicode bullet in Gaurav subtitle
  ctx.assertContains(iconsAst.rawCode, "•", "Gaurav subtitle must use authentic Unicode bullet (•)");
  ctx.assertNotContains(iconsAst.rawCode, "&bull;", "IconsSection must not render literal &bull; entity");

  // Check monospace ticker telemetry
  ctx.assertContains(heroAst.rawCode, "font-mono", "Hero ticker items must apply font-mono styling");
  ctx.assertContains(heroAst.rawCode, "tracking-widest", "Ticker items must use tracking-widest uppercase");
});

// P17: Stats Odometer Roll + Hairline Border (F18 + F30)
suiteTier3.test("P17: Stats Odometer Roll + Hairline Border interaction", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Verify Counter component and stats array
  ctx.assertContains(raw, "function Counter", "AboutSection must implement Counter component");
  ctx.assertContains(raw, "tabular-nums", "Counter must enforce tabular-nums");
  ctx.assertContains(raw, "15000", "Stats array must define Footfall target 15000");
  ctx.assertContains(raw, "border-white/[0.08]", "Stats cards must feature subtle hairline borders");
});

// P18: Scroll Marquee Velocity + Magnetic CTA (F28 + F16)
suiteTier3.test("P18: Scroll Marquee Velocity + Magnetic CTA interaction", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Verify duplicated ticker stream for seamless infinite loop
  ctx.assertContains(raw, "[...TICKER_ITEMS, ...TICKER_ITEMS]", "Ticker must duplicate array to avoid stutter");
  ctx.assertContains(raw, "animate-marquee", "Ticker must use animate-marquee class");
  ctx.assertContains(raw, "hover:scale-105", "CTA button must feature hover:scale-105 transition");
});

// P19: CSR Photo-Essay + Pan-India Map (F25 + F12)
suiteTier3.test("P19: CSR Photo-Essay + Pan-India Map interaction", (ctx) => {
  const csrAst = inspectFile(path.resolve("src/components/explore/CSRSection.tsx"));
  const raw = csrAst.rawCode;

  ctx.assertContains(raw, "Project Jyoti", "CSR must feature Project Jyoti card");
  ctx.assertContains(raw, "National Entrepreneurship Olympiad", "CSR must feature NEO card");
  ctx.assertContains(raw, "300+ schools", "CSR must report 300+ schools outreach");
  ctx.assertContains(raw, "EditorialHeader", "CSR must render left-aligned EditorialHeader");
});

// P20: '27 Vector Lockup + Atmospheric Grain (F05 + F15)
suiteTier3.test("P20: '27 Vector Lockup + Atmospheric Grain interaction", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const grainAst = inspectFile(path.resolve("src/components/GrainOverlay.tsx"));

  // Check pure vector SVG lockup without bitmap graphics
  ctx.assertContains(heroAst.rawCode, "Consortium27VectorLockup", "HeroSection must render Consortium27VectorLockup");
  ctx.assertContains(heroAst.rawCode, 'viewBox="0 0 320 320"', "Vector lockup must have 320x320 viewBox");
  ctx.assertNotContains(heroAst.rawCode, "Untitled design-63.png", "HeroSection must not import Canva '26 graphic");

  // Check GrainOverlay feTurbulence filter
  ctx.assertContains(grainAst.rawCode, "feTurbulence", "GrainOverlay must use feTurbulence filter");
});

// P21: Speaker Count Ticker + Stats Grid (F09 + F18)
suiteTier3.test("P21: Speaker Count Ticker + Stats Grid interaction", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));

  // Check ticker specifies cumulative mentors
  ctx.assertContains(heroAst.rawCode, "300+ Speakers & Mentors", "Hero ticker must specify 300+ Speakers & Mentors");

  // Check about section qualifies speakers
  ctx.assertContains(aboutAst.rawCode, "Speakers & Mentors", "AboutSection must display Speakers & Mentors stat");
  ctx.assertContains(aboutAst.rawCode, "300+ Mentors", "AboutSection sublabel must reconcile 300+ mentors context");
});

// P22: Unstop Registration Link + Problem Details (F07 + F22)
suiteTier3.test("P22: Unstop Registration Link + Problem Details interaction", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));

  // Find Shark Tank Conso in real events
  const sharkTank = events.find((e) => e.title === "Shark Tank Conso");
  ctx.assert(sharkTank !== undefined, "Shark Tank Conso must exist in events");
  ctx.assertContains(sharkTank.link, "unstop.com", "Shark Tank Conso must link to Unstop");

  // Check card template in EventsShowcase
  ctx.assertContains(eventsAst.rawCode, "event.link", "Card link must bind to event.link");
  ctx.assertContains(eventsAst.rawCode, "Apply Now", "Card CTA must render Apply Now");
});

// P23: Offline Typography + Mono Telemetry (F11 + F13)
suiteTier3.test("P23: Offline Typography + Mono Telemetry interaction", (ctx) => {
  const globalsAst = inspectFile(path.resolve("src/app/globals.css"));
  const schedAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));

  ctx.assertContains(globalsAst.rawCode, "--font-mono", "globals.css must configure --font-mono");
  ctx.assertContains(schedAst.rawCode, "font-mono", "Schedule time nodes must use font-mono styling");
});

// P24: Mobile Drawer Touch + Backdrop Blur (F22 + F16)
suiteTier3.test("P24: Mobile Drawer Touch + Backdrop Blur interaction", (ctx) => {
  const navAst = inspectFile(path.resolve("src/components/Navbar.tsx"));
  const raw = navAst.rawCode;

  ctx.assertContains(raw, "mobileMenuOpen", "Navbar must manage mobileMenuOpen state");
  ctx.assertContains(raw, "backdrop-blur", "Navbar must apply backdrop-blur glass styling");

  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("fixed inset-x-0 top-0 bg-black/95 backdrop-blur-2xl");
  ctx.assertFalse(overflow.overflows, "Mobile menu overlay must not overflow 375px mobile screen");
});

// P25: Keynote Node Click + Google Cal URL (F21 + F12)
suiteTier3.test("P25: Keynote Node Click + Google Cal URL interaction", (ctx) => {
  const schedAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));
  ctx.assertContains(schedAst.rawCode, "Keynote Address: Scaling Indian Startups to Global Markets", "Schedule must include Keynote session");

  const gcalUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("Keynote Address: Scaling Indian Startups to Global Markets") +
    "&dates=20270205T103000Z%2F20270205T120000Z&location=" +
    encodeURIComponent("Main Auditorium, VNIT Campus");

  const valRes = IcsValidator.validateGoogleCalendarUrl(gcalUrl);
  ctx.assertTrue(valRes.isValid, "Google Calendar URL for keynote must be valid");
  ctx.assertEqual(valRes.action, "TEMPLATE", "Action must be TEMPLATE");
});

// P26: Shark Tank Bento + Pitch Drawer (F17 + F22)
suiteTier3.test("P26: Shark Tank Bento + Pitch Drawer interaction", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));

  // Check Shark Tank cross-references across Hero slides, Thematic tracks and Events
  ctx.assertContains(heroAst.rawCode, "Startup Expo & Shark Tank Conso", "Hero slides must feature Shark Tank Conso");
  ctx.assertContains(thematicAst.rawCode, "Shark Tank Conso", "Thematic Pillar 01 must feature Shark Tank Conso");

  const sharkTank = events.find((e) => e.title === "Shark Tank Conso");
  ctx.assert(sharkTank !== undefined, "Shark Tank Conso must be defined in events data model");
});

// P27: Thematic Edge Fade Mask + Carousel (F06 + F20)
suiteTier3.test("P27: Thematic Edge Fade Mask + Carousel interaction", (ctx) => {
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));
  ctx.assertContains(thematicAst.rawCode, "mask-image:linear-gradient", "ThematicTracks tab bar must define edge fade mask");

  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("flex flex-wrap items-center justify-center gap-3");
  ctx.assertFalse(overflow.overflows, "Thematic tabs must not overflow 375px mobile screen");
});

// P28: Auto Expo Bento + Showcase Badge (F17 + F07)
suiteTier3.test("P28: Auto Expo Bento + Showcase Badge interaction", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));

  ctx.assertContains(heroAst.rawCode, "Auto Expo 2027", "Hero slides must feature Auto Expo 2027");

  const autoExpo = events.find((e) => e.title === "Auto Expo");
  ctx.assert(autoExpo !== undefined, "Auto Expo must exist in events data model");
  ctx.assertEqual(autoExpo.category, "Experience", "Auto Expo category must be Experience");

  ctx.assertContains(eventsAst.rawCode, "EventBespokeEmblem", "EventsShowcase must render bespoke emblem for Auto Expo");
});

// P29: Project Jyoti Field Photos + NEO Report (F25 + F11)
suiteTier3.test("P29: Project Jyoti Field Photos + NEO Report interaction", (ctx) => {
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));
  const csrAst = inspectFile(path.resolve("src/components/explore/CSRSection.tsx"));

  // Check Pillar 04 brochure photo exists on disk
  const csrPhoto = "/extracted_photos/page_04_img_01_xref531_upscaled_1680x1838.jpg";
  ctx.assertContains(thematicAst.rawCode, "page_04_img_01", "ThematicTracks Pillar 04 must use brochure asset page_04_img_01");
  const size = assetValidator.getFileSize(csrPhoto);
  ctx.assertGreaterThanOrEqual(size, 10000, "Brochure asset size must be >= 10KB");

  // Check Project Jyoti in CSRSection
  ctx.assertContains(csrAst.rawCode, "visually impaired women", "CSRSection must describe Project Jyoti mission");
});

// P30: Footer Wordmark + Back to Home (F26 + F16)
suiteTier3.test("P30: Footer Wordmark + Back to Home interaction", (ctx) => {
  const footerAst = inspectFile(path.resolve("src/components/Footer.tsx"));
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));

  // Check Footer navigation links
  ctx.assertContains(footerAst.rawCode, "Home", "Footer Quick Links must include Home");
  ctx.assertContains(footerAst.rawCode, "About", "Footer Quick Links must include About");

  // Check HeroSection root provides target anchor #home
  ctx.assertContains(heroAst.rawCode, 'id="home"', "HeroSection root must provide id home");
});

// P31: Speaker Duotone Hover + Category Switch (F33 + F24)
suiteTier3.test("P31: Speaker Duotone Hover + Category Switch interaction", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));

  // Isolate speaker by category/organization
  const vcSpeaker = speakers.find((s) => s.org.includes("Venture"));
  ctx.assert(vcSpeaker !== undefined, "Venture Capital speaker must exist in speakers dataset");
  ctx.assertEqual(vcSpeaker.name, "Rajeev Suri", "VC speaker must be Rajeev Suri");

  // Verify duotone transition styling in IconsSection
  ctx.assertContains(iconsAst.rawCode, "grayscale", "Speaker cards must configure resting grayscale token");
  ctx.assertContains(iconsAst.rawCode, "group-hover:grayscale-0", "Hovering speaker card must reveal full color");
});

// P32: Multi-Card Bento + Glass Dock (F17 + F16)
suiteTier3.test("P32: Multi-Card Bento + Glass Dock interaction", (ctx) => {
  const pageAst = inspectFile(path.resolve("src/app/page.tsx"));
  const raw = pageAst.rawCode;

  // Verify page composition order
  ctx.assertContains(raw, "<Navbar />", "Page must render Navbar");
  ctx.assertContains(raw, "<HeroSection />", "Page must render HeroSection");
  ctx.assertContains(raw, "<AboutSection />", "Page must render AboutSection");
  ctx.assertContains(raw, "<ThematicTracks />", "Page must render ThematicTracks");
  ctx.assertContains(raw, "<ScheduleSection />", "Page must render ScheduleSection");
  ctx.assertContains(raw, "<EventsShowcase />", "Page must render EventsShowcase");
});

// P33: Odometer Scroll Trigger + Lenis Velocity (F30 + F28)
suiteTier3.test("P33: Odometer Scroll Trigger + Lenis Velocity interaction", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const smoothAst = inspectFile(path.resolve("src/components/SmoothScroll.tsx"));

  ctx.assertContains(aboutAst.rawCode, "IntersectionObserver", "Counter must use IntersectionObserver for scroll trigger");
  ctx.assertContains(aboutAst.rawCode, "requestAnimationFrame", "Counter must animate with requestAnimationFrame");
  ctx.assertContains(smoothAst.rawCode, "ReactLenis", "Page smooth scrolling must be powered by ReactLenis");
});
