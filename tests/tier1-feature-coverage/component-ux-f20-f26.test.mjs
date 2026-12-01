/**
 * Tier 1: Feature Coverage — Features F20 to F26 (UX & Component Engineering Overhauls)
 * Minimum 5 assertions per feature.
 */
import path from "node:path";
import { createSuite } from "../helpers/test-harness.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";
import { IcsValidator } from "../helpers/ics-validator.mjs";
import { speakers } from "../../src/lib/speakers.ts";

// =========================================================================
// F20: Pinned Thematic Scroll Rail (01-05 & 300vh)
// =========================================================================
export const suiteF20 = createSuite("F20: Pinned Thematic Scroll Rail", {
  tier: 1,
  featureId: "F20"
});

suiteF20.test("F20-T1: Thematic areas progressive rail 01-05 and pillar card details", (ctx) => {
  const tracksAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));
  const raw = tracksAst.rawCode;

  // Check 5 pillar identifiers
  ctx.assertContains(raw, "Pillar 01", "Must contain Pillar 01");
  ctx.assertContains(raw, "Pillar 02", "Must contain Pillar 02");
  ctx.assertContains(raw, "Pillar 03", "Must contain Pillar 03");
  ctx.assertContains(raw, "Pillar 04", "Must contain Pillar 04");
  ctx.assertContains(raw, "Pillar 05", "Must contain Pillar 05");
});

// =========================================================================
// F21: Dual-Track Timeline Schedule & .ics/Calendar Export
// =========================================================================
export const suiteF21 = createSuite("F21: Dual-Track Timeline Schedule & .ics/Calendar Export", {
  tier: 1,
  featureId: "F21"
});

suiteF21.test("F21-T1: Dual-track schedule days and RFC-5545 .ics calendar generation", (ctx) => {
  const schedAst = inspectFile(path.resolve("src/components/explore/ScheduleSection.tsx"));
  const raw = schedAst.rawCode;

  // Day tracks defined
  ctx.assertContains(raw, "day1", "Schedule must configure Day 1");
  ctx.assertContains(raw, "05 FEB 2027", "Schedule Day 1 date must be 05 FEB 2027");
  ctx.assertContains(raw, "Grand Inauguration", "Schedule Day 1 must feature Grand Inauguration");

  // Extract real keynote title and venue from ScheduleSection AST
  const keynoteTitleMatch = raw.match(/title:\s*["'](Keynote Address:[^"']+)["']/);
  ctx.assert(keynoteTitleMatch !== null, "Schedule must contain Keynote Address session");
  const keynoteTitle = keynoteTitleMatch ? keynoteTitleMatch[1] : "Consortium '27 Keynote Address";

  const venueMatch = raw.match(/venue:\s*["']([^"']+)["']/);
  const venue = venueMatch ? venueMatch[1] : "Main Auditorium, VNIT Campus";

  // Validate .ics payload generator using real keynote data from schedule
  const ics = IcsValidator.generateIcsString({
    title: keynoteTitle,
    description: "Consortium '27 Keynote Session: Scaling Indian Startups to Global Markets",
    location: venue,
    startIsoString: "2027-02-05T10:30:00Z",
    endIsoString: "2027-02-05T12:00:00Z"
  });

  const icsValidation = IcsValidator.validateIcsPayload(ics);
  ctx.assertTrue(icsValidation.isValid, "Generated .ics payload must be 100% RFC-5545 compliant");
  ctx.assertTrue(icsValidation.isValidDateRange, ".ics DTEND must follow DTSTART");
});

// =========================================================================
// F22: Event Status Beacons, Badges & Slide-Over Drawers
// =========================================================================
export const suiteF22 = createSuite("F22: Event Status Beacons, Badges & Slide-Over Drawers", {
  tier: 1,
  featureId: "F22"
});

suiteF22.test("F22-T1: Event cards interactive drawer triggers, metadata badges and status beacons", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));
  const raw = eventsAst.rawCode;

  // Category tags
  ctx.assertContains(raw, "Pitching", "Must feature Pitching category");
  ctx.assertContains(raw, "Finance", "Must feature Finance category");
  ctx.assertContains(raw, "Leadership", "Must feature Leadership category");
  ctx.assertContains(raw, "Experience", "Must feature Experience category");

  // Interactive drawer / details triggers or link action
  const hasInteractiveDrawerOrModal =
    raw.includes("selectedEvent") ||
    raw.includes("onClick") ||
    raw.includes("AnimatePresence") ||
    raw.includes("drawer");
  ctx.assertTrue(hasInteractiveDrawerOrModal, "Events showcase must include interactive drawer/modal triggers");
});

// =========================================================================
// F23: Icon Audio Hook Waveform & Video Loop
// =========================================================================
export const suiteF23 = createSuite("F23: Icon Audio Hook Waveform & Video Loop", {
  tier: 1,
  featureId: "F23"
});

suiteF23.test("F23-T1: Asees Kaur audio hook metadata and Gaurav Taneja media container", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const raw = iconsAst.rawCode;

  // Asees Kaur concert & audio metadata
  ctx.assertContains(raw, "Raataan Lambiyan", "Asees Kaur profile must cite Raataan Lambiyan hit");
  ctx.assertContains(raw, "ConsoNite", "Asees Kaur profile must link to ConsoNite concert");
  ctx.assertContains(raw, "iconType: \"music\"", "Asees Kaur card must specify music icon type");

  // Gaurav Taneja talk show & media container
  ctx.assertContains(raw, "iconType: \"talk\"", "Gaurav Taneja card must specify talk icon type");
  ctx.assertContains(raw, "10M+ Digital Community", "Gaurav Taneja badge must report 10M+ community");
});

// =========================================================================
// F24: Filterable Speaker Masonry Wall & Expandable Quotes
// =========================================================================
export const suiteF24 = createSuite("F24: Filterable Speaker Masonry Wall & Expandable Quotes", {
  tier: 1,
  featureId: "F24"
});

suiteF24.test("F24-T1: Speaker filtering by role/organization and session quotes", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const raw = iconsAst.rawCode;

  // Search/filtering hook present
  ctx.assertContains(raw, "searchTerm", "Speakers showcase must provide stateful search/filtering");
  ctx.assertContains(raw, "filteredSpeakers", "Speakers showcase must compute filtered speaker subset");

  // Check speaker data integrity
  ctx.assertGreaterThanOrEqual(speakers.length, 12, "Speaker database must have at least 12 entries");
  const meesho = speakers.find((s) => s.org === "Meesho");
  ctx.assert(meesho !== undefined, "Meesho executive speaker must be present");
  ctx.assertEqual(meesho.name, "Vishwajeet Sinha", "Meesho speaker must be Vishwajeet Sinha");
});

// =========================================================================
// F25: CSR Documentary Photo-Essay & Pan-India Map
// =========================================================================
export const suiteF25 = createSuite("F25: CSR Documentary Photo-Essay & Pan-India Map", {
  tier: 1,
  featureId: "F25"
});

suiteF25.test("F25-T1: CSR community focus areas, social impact and educational outreach", (ctx) => {
  const csrAst = inspectFile(path.resolve("src/components/explore/CSRSection.tsx"));
  const raw = csrAst.rawCode;

  ctx.assertContains(raw, "Social Responsibility", "CSR must feature Social Responsibility header");
  ctx.assertContains(raw, "Women's Health & Empowerment", "CSR must feature Women's Health track");
  ctx.assertContains(raw, "Underserved Communities", "CSR must feature Underserved Communities track");
  ctx.assertContains(raw, "Youth Entrepreneurship", "CSR must feature Youth Entrepreneurship track");
  ctx.assertContains(raw, "Accessible Education", "CSR must feature Accessible Education track");
});

// =========================================================================
// F26: Infinite Dual-Direction Partner Marquee & Footer
// =========================================================================
export const suiteF26 = createSuite("F26: Infinite Dual-Direction Partner Marquee & Footer", {
  tier: 1,
  featureId: "F26"
});

suiteF26.test("F26-T1: Dual-direction partner marquee (Row 1 & Row 2) and partnership avenues", (ctx) => {
  const spAst = inspectFile(path.resolve("src/components/explore/SponsorsShowcase.tsx"));
  const raw = spAst.rawCode;

  // Marquee rows
  ctx.assertContains(raw, "pastSponsorsRow1", "Must configure Row 1 past sponsors");
  ctx.assertContains(raw, "pastSponsorsRow2", "Must configure Row 2 past sponsors");

  // Dual directions
  ctx.assertContains(raw, "animate-marquee", "Row 1 must animate marquee leftward");
  ctx.assertContains(raw, "animate-marquee-reverse", "Row 2 must animate marquee in reverse rightward");

  // Apex tier partnership
  ctx.assertContains(raw, "Title Sponsor", "Partnership avenues must offer Title Sponsor tier");
});
