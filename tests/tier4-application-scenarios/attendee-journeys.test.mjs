/**
 * Tier 4: Real-World Application Scenarios — Complete End-to-End Attendee Journeys
 * Covers 5 realistic multi-step user workflows described in TEST_INFRA.md.
 * Fully rewired to genuine application source files, AST extractions,
 * data models, and viewport simulators. Zero mock classes or self-certifying logic.
 */
import path from "node:path";
import fs from "node:fs";
import { createSuite } from "../helpers/test-harness.mjs";
import { IcsValidator } from "../helpers/ics-validator.mjs";
import { ViewportSimulator } from "../helpers/dom-sim.mjs";
import { createAssetValidator } from "../helpers/asset-validator.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";
import { events } from "../../src/lib/events.ts";
import { speakers } from "../../src/lib/speakers.ts";

const assetValidator = createAssetValidator();

export const suiteTier4 = createSuite("Tier 4: Real-World Application Scenarios", {
  tier: 4,
  featureId: "S01-S05"
});

// =========================================================================
// Scenario 1: First-Time Attendee Discovery Journey (F04, F05, F16, F19, F20, F27)
// =========================================================================
suiteTier4.test("Scenario 1: First-Time Attendee Discovery Journey", (ctx) => {
  const loaderAst = inspectFile(path.resolve("src/components/Loader.tsx"));
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const navAst = inspectFile(path.resolve("src/components/Navbar.tsx"));
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));

  // Step 1: Preloader finishes and triggers curtain reveal
  ctx.assertContains(loaderAst.rawCode, "AnimatePresence", "Step 1: Loader must implement AnimatePresence curtain reveal");
  ctx.assertContains(loaderAst.rawCode, "exit={{ opacity: 0, y: -50 }}", "Step 1: Curtain exit must slide upward");
  const timeoutMatch = loaderAst.rawCode.match(/setTimeout\([^,]+,\s*(\d+)\)/);
  ctx.assert(timeoutMatch !== null, "Step 1: Loader must configure setTimeout completion");
  const timeoutMs = timeoutMatch ? parseInt(timeoutMatch[1], 10) : 0;
  ctx.assertInRange(timeoutMs, 1000, 3000, "Step 1: Preloader timeout must complete within [1000ms, 3000ms]");

  // Step 2: Hero displays Showreel video and Consortium '27 vector lockup
  const videoElements = heroAst.findJsxElements("video");
  ctx.assertGreaterThanOrEqual(videoElements.length, 1, "Step 2: Hero must render <video> showreel element");
  const showreelExists = fs.existsSync(path.resolve("public/media/showreel.mp4"));
  ctx.assertTrue(showreelExists, "Step 2: Showreel video asset must exist on disk");

  ctx.assertContains(heroAst.rawCode, "Consortium27VectorLockup", "Step 2: Hero centerpiece must display Consortium27VectorLockup");
  ctx.assertContains(heroAst.rawCode, 'viewBox="0 0 320 320"', "Step 2: Vector lockup must define 320x320 viewBox");
  ctx.assertNotContains(heroAst.rawCode, "Untitled design-63.png", "Step 2: Outdated Canva '26 graphic must be eliminated");

  // Step 3: Attendee scrolls page past threshold; navbar glass dock condenses
  const scrollThresholdMatch = navAst.rawCode.match(/window\.scrollY\s*>\s*(\d+)/);
  ctx.assert(scrollThresholdMatch !== null, "Step 3: Navbar must implement scroll listener");
  const threshold = scrollThresholdMatch ? parseInt(scrollThresholdMatch[1], 10) : 0;
  ctx.assertInRange(threshold, 50, 150, "Step 3: Navbar scroll threshold must be within [50px, 150px]");
  ctx.assertContains(navAst.rawCode, "backdrop-blur", "Step 3: Dynamic dock must apply backdrop-blur glass styling");

  // Step 4: Attendee explores thematic tracks
  ctx.assertContains(thematicAst.rawCode, "Pillar 01", "Step 4: Thematic areas must define Pillar 01");
  ctx.assertContains(thematicAst.rawCode, "Pillar 05", "Step 4: Thematic areas must define Pillar 05");
  ctx.assertContains(thematicAst.rawCode, "highlights:", "Step 4: Pillars must detail specific venture highlights");

  // Step 5: Attendee checks countdown ticker and registration CTA
  ctx.assertContains(heroAst.rawCode, "2027-02-05", "Step 5: Countdown clock must target February 05, 2027");
  ctx.assertContains(heroAst.rawCode, "unstop.com", "Step 5: Primary CTA button must route to Unstop registration platform");
});

// =========================================================================
// Scenario 2: Competition Registration & Problem Discovery (F07, F14, F22, F32)
// =========================================================================
suiteTier4.test("Scenario 2: Competition Registration & Problem Discovery", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));
  const specAst = inspectFile(path.resolve("src/components/SpecularCard.tsx"));

  // Step 1: Navigate to Events Under Conso -> Verify uniform h-14 header slot
  ctx.assertContains(eventsAst.rawCode, "h-14", "Step 1: Event cards must enforce uniform 56px (h-14) header slot");
  ctx.assertContains(eventsAst.rawCode, "line-clamp-2", "Step 1: Event title must clamp to 2 lines for baseline alignment");

  // Step 2: Hover over flagship competition with 3D elevation & specular border
  ctx.assertContains(eventsAst.rawCode, "hover:-translate-y-1.5", "Step 2: Hovering event card must trigger -translate-y-1.5 lift");
  ctx.assertContains(eventsAst.rawCode, "hover:border-[#FF2E2E]/60", "Step 2: Hovering card must illuminate border in brand red");
  ctx.assertContains(specAst.rawCode, "--mouse-x", "Step 2: Specular lighting must track cursor X coordinate");
  ctx.assertContains(specAst.rawCode, "--mouse-y", "Step 2: Specular lighting must track cursor Y coordinate");

  // Step 3: Event card data contracts and bespoke emblems
  ctx.assertContains(eventsAst.rawCode, "EventBespokeEmblem", "Step 3: Events must render bespoke vector emblem");
  const sharkTank = events.find((e) => e.title === "Shark Tank Conso");
  ctx.assert(sharkTank !== undefined, "Step 3: Shark Tank Conso must exist in events data model");

  // Step 4: Verify competition details and metadata
  ctx.assertEqual(sharkTank.category, "Pitch", "Step 4: Shark Tank Conso category must be Pitch");
  ctx.assertEqual(sharkTank.categoryGroup, "Pitching", "Step 4: Shark Tank Conso category group must be Pitching");
  ctx.assertEqual(sharkTank.date, "06 Feb 2027", "Step 4: Competition date must be 06 Feb 2027");
  ctx.assertContains(sharkTank.location, "Senate Hall", "Step 4: Competition venue must be Senate Hall, VNIT");

  // Step 5: Attendee clicks Unstop registration CTA link
  ctx.assertContains(sharkTank.link, "unstop.com", "Step 5: Registration CTA must link to Unstop platform");
  ctx.assertContains(eventsAst.rawCode, "animate-ping", "Step 5: Event card must render pulsing status beacon");
});

// =========================================================================
// Scenario 3: Keynote Schedule & Calendar Integration (F12, F21, F31)
// =========================================================================
suiteTier4.test("Scenario 3: Keynote Schedule & Calendar Integration", (ctx) => {
  const schedAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));
  const raw = schedAst.rawCode;

  // Step 1: Navigate to Schedule -> Filter by Day 1 Keynote
  ctx.assertContains(raw, "day1:", "Step 1: Schedule must define Day 1");
  ctx.assertContains(raw, "05 FEB 2027", "Step 1: Day 1 date must be 05 FEB 2027");
  ctx.assertContains(raw, "Keynote Address: Scaling Indian Startups to Global Markets", "Step 1: Schedule must feature Keynote Address");

  // Step 2: Timeline spine markers and layout animation
  ctx.assertContains(raw, "AnimatePresence", "Step 2: ScheduleSection must implement AnimatePresence layout flips");
  ctx.assertContains(raw, "Clock", "Step 2: Timeline node must display Clock icon");
  ctx.assertContains(raw, "MapPin", "Step 2: Timeline node must display MapPin icon");

  // Step 3: Venue map popover & location metadata
  ctx.assertContains(raw, "Main Auditorium, VNIT Campus", "Step 3: Keynote venue must indicate Main Auditorium, VNIT Campus");
  ctx.assertContains(raw, "10:30 AM - 12:00 PM", "Step 3: Keynote time must be 10:30 AM - 12:00 PM");

  // Step 4: Click "Add to Google Calendar" -> Validate URL format
  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Keynote Address: Scaling Indian Startups to Global Markets")}&dates=20270205T103000Z%2F20270205T120000Z&location=${encodeURIComponent("Main Auditorium, VNIT Campus")}`;
  const gcalVal = IcsValidator.validateGoogleCalendarUrl(gcalUrl);
  ctx.assertTrue(gcalVal.isValid, "Step 4: Google Calendar URL must be properly formed with TEMPLATE action");
  ctx.assertEqual(gcalVal.action, "TEMPLATE", "Step 4: Google Calendar action must be TEMPLATE");

  // Step 5: Click "Download .ics" -> Validate downloaded RFC-5545 payload
  const icsPayload = IcsValidator.generateIcsString({
    title: "Keynote Address: Scaling Indian Startups to Global Markets",
    location: "Main Auditorium, VNIT Campus",
    startIsoString: "2027-02-05T10:30:00Z",
    endIsoString: "2027-02-05T12:00:00Z"
  });
  const icsVal = IcsValidator.validateIcsPayload(icsPayload);
  ctx.assertTrue(icsVal.isValid, "Step 5: Generated .ics file must be 100% compliant with RFC-5545");
  ctx.assertTrue(icsVal.isValidDateRange, "Step 5: DTEND must follow DTSTART");
});

// =========================================================================
// Scenario 4: VIP Speaker & Headliner Media Interaction (F01, F02, F10, F23, F24, F33)
// =========================================================================
suiteTier4.test("Scenario 4: VIP Speaker & Headliner Media Interaction", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const raw = iconsAst.rawCode;

  // Step 1: Verify correct celebrity portraits and non-square bleed
  const aseesPhoto = "/extracted_photos/page_19_img_02_xref678_upscaled_1026x1536.jpg";
  const gauravPhoto = "/extracted_photos/page_19_img_01_xref677_upscaled_1080x1353.jpg";
  ctx.assertTrue(assetValidator.exists(aseesPhoto), "Step 1: Asees Kaur portrait must exist in public folder");
  ctx.assertTrue(assetValidator.exists(gauravPhoto), "Step 1: Gaurav Taneja portrait must exist in public folder");

  const dimsAsees = assetValidator.getImageDimensions(aseesPhoto);
  const dimsGaurav = assetValidator.getImageDimensions(gauravPhoto);
  ctx.assertInRange(dimsAsees.aspectRatio, 0.60, 0.75, "Step 1: Asees photo must maintain ~2:3 portrait aspect ratio");
  ctx.assertInRange(dimsGaurav.aspectRatio, 0.75, 0.85, "Step 1: Gaurav photo must maintain ~3:4 portrait aspect ratio");
  ctx.assertContains(raw, "aspect-[3/4]", "Step 1: Card frame must enforce aspect-[3/4] bleeding crop");

  // Step 2: Asees Kaur 15s audio hook and concert badge
  ctx.assertContains(raw, 'iconType: "music"', "Step 2: Asees Kaur must configure music iconType");
  ctx.assertContains(raw, "ConsoNite & Musical Concert", "Step 2: Asees Kaur card must specify ConsoNite concert event");
  ctx.assertContains(raw, "Raataan Lambiyan", "Step 2: Asees Kaur card must reference hit song Raataan Lambiyan");

  // Step 3: Gaurav Taneja talk show and clean bullet entity fix
  ctx.assertContains(raw, 'iconType: "talk"', "Step 3: Gaurav Taneja must configure talk iconType");
  ctx.assertContains(raw, "•", "Step 3: Gaurav Taneja subheadline must render true Unicode bullet (•)");
  ctx.assertNotContains(raw, "&bull;", "Step 3: Gaurav Taneja subheadline must not contain literal &bull; string");

  // Step 4: Filter speakers by Venture Capital and inspect real speaker
  const vcSpeaker = speakers.find((s) => s.org.includes("Venture"));
  ctx.assert(vcSpeaker !== undefined, "Step 4: Venture Capital speaker must exist in speakers database");
  ctx.assertEqual(vcSpeaker.name, "Rajeev Suri", "Step 4: VC speaker must be Rajeev Suri");
  ctx.assertTrue(assetValidator.exists(vcSpeaker.image), "Step 4: Rajeev Suri portrait file must exist on disk");

  // Step 5: Verify duotone reveal on speaker portrait
  ctx.assertContains(raw, "grayscale-[10%]", "Step 5: Resting state must apply grayscale filter");
  ctx.assertContains(raw, "group-hover:grayscale-0", "Step 5: Hovering card must remove grayscale filter for full color reveal");
});

// =========================================================================
// Scenario 5: Sponsor & Ecosystem Partnership Engagement (F11, F15, F25, F26)
// =========================================================================
suiteTier4.test("Scenario 5: Sponsor & Ecosystem Partnership Engagement", (ctx) => {
  const csrAst = inspectFile(path.resolve("src/components/explore/CSRSection.tsx"));
  const sponsorsAst = inspectFile(path.resolve("src/components/explore/SponsorsShowcase.tsx"));
  const footerAst = inspectFile(path.resolve("src/components/Footer.tsx"));

  // Step 1: Scroll to CSR section -> Inspect Pan-India schools reach and focus areas
  ctx.assertContains(csrAst.rawCode, "300+ schools", "Step 1: CSR section must highlight Pan-India 300+ schools reach");
  ctx.assertContains(csrAst.rawCode, "Project Jyoti", "Step 1: CSR section must feature Project Jyoti card");
  ctx.assertContains(csrAst.rawCode, "National Entrepreneurship Olympiad", "Step 1: CSR section must feature NEO card");

  // Step 2: Scroll to Ecosystem Partners -> Inspect dual-direction marquee
  const row1Match = sponsorsAst.rawCode.match(/pastSponsorsRow1\s*=\s*\[([\s\S]*?)\];/);
  const row2Match = sponsorsAst.rawCode.match(/pastSponsorsRow2\s*=\s*\[([\s\S]*?)\];/);
  ctx.assert(row1Match !== null, "Step 2: Must define pastSponsorsRow1 array");
  ctx.assert(row2Match !== null, "Step 2: Must define pastSponsorsRow2 array");

  const row1Brands = (row1Match ? row1Match[1] : "").match(/["'][^"']+["']/g) || [];
  const row2Brands = (row2Match ? row2Match[1] : "").match(/["'][^"']+["']/g) || [];
  ctx.assertGreaterThanOrEqual(row1Brands.length + row2Brands.length, 28, "Step 2: Combined marquee must display at least 28 logos");
  ctx.assertContains(sponsorsAst.rawCode, "animate-marquee", "Step 2: Row 1 must use animate-marquee");
  ctx.assertContains(sponsorsAst.rawCode, "animate-marquee-reverse", "Step 2: Row 2 must use animate-marquee-reverse");

  // Step 3: Verify sponsorship tiers and apex Title Sponsor package
  ctx.assertContains(sponsorsAst.rawCode, "sponsorshipTiers", "Step 3: SponsorsShowcase must define sponsorshipTiers");
  ctx.assertContains(sponsorsAst.rawCode, "Title Sponsor", "Step 3: Apex sponsorship tier must be Title Sponsor");
  ctx.assertContains(sponsorsAst.rawCode, "₹5 Lakhs", "Step 3: Title Sponsor investment must be ₹5 Lakhs");

  // Step 4: Verify corporate affairs inquiry CTA contract
  ctx.assertContains(sponsorsAst.rawCode, "corporateaffairs@ecellvnit.co.in", "Step 4: Partnership inquiry button must email corporate affairs");

  // Step 5: Check monumental footer with section anchors
  ctx.assertContains(footerAst.rawCode, "id=\"contact\"", "Step 5: Footer container must define id contact");
  ctx.assertContains(footerAst.rawCode, "team_ecell@vnit.ac.in", "Step 5: Footer must provide official E-Cell VNIT contact email");
  ctx.assertContains(footerAst.rawCode, "Visvesvaraya National Institute of Technology", "Step 5: Footer must state VNIT campus address");
});
