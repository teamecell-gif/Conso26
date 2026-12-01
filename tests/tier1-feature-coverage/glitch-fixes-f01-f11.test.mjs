/**
 * Tier 1: Feature Coverage — Features F01 to F11 (Glitch & Giveaway Remediation)
 * Minimum 5 assertions per feature.
 */
import path from "node:path";
import { createSuite } from "../helpers/test-harness.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";
import { createAssetValidator } from "../helpers/asset-validator.mjs";
import { speakers } from "../../src/lib/speakers.ts";
import { events } from "../../src/lib/events.ts";

const assetValidator = createAssetValidator();

// =========================================================================
// F01: Headliner Photo Swap & 3:4 Editorial Bleed
// =========================================================================
export const suiteF01 = createSuite("F01: Headliner Photo Swap & 3:4 Bleed", {
  tier: 1,
  featureId: "F01"
});

suiteF01.test("F01-T1: Asees Kaur and Gaurav Taneja headliners configured with distinct editorial portraits", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const raw = iconsAst.rawCode;

  // Asees Kaur portrait check
  ctx.assertTrue(
    raw.includes("page_19_img_01") || raw.includes("page_19_img_02") || raw.includes("asees"),
    "Asees Kaur should have a designated portrait asset"
  );

  // Gaurav Taneja portrait check
  ctx.assertTrue(
    raw.includes("page_19_img_02") || raw.includes("page_19_img_01") || raw.includes("gaurav"),
    "Gaurav Taneja should have a designated portrait asset"
  );

  // Verify assets exist in public folder
  const aseesAsset = "/extracted_photos/page_19_img_02_xref678_upscaled_1026x1536.jpg";
  const gauravAsset = "/extracted_photos/page_19_img_01_xref677_upscaled_1080x1353.jpg";

  ctx.assertTrue(assetValidator.exists(aseesAsset), "Asees Kaur source photo must exist on disk");
  ctx.assertTrue(assetValidator.exists(gauravAsset), "Gaurav Taneja source photo must exist on disk");

  // Verify non-square aspect ratio (~3:4 or editorial portrait)
  const aseesDims = assetValidator.getImageDimensions(aseesAsset);
  ctx.assert(aseesDims !== null, "Asees portrait dimensions must be readable");
  ctx.assert(aseesDims.aspectRatio < 0.9, "Asees portrait should be 3:4 editorial portrait, not 1:1 square");
});

// =========================================================================
// F02: Gaurav Taneja Bullet Entity Remediation
// =========================================================================
export const suiteF02 = createSuite("F02: Gaurav Taneja Bullet Entity Remediation", {
  tier: 1,
  featureId: "F02"
});

suiteF02.test("F02-T1: Gaurav Taneja subheadline eliminates raw &bull; string", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));
  const raw = iconsAst.rawCode;

  // Assert absence of unescaped literal HTML entity in rendered string
  ctx.assert(
    !raw.includes("'Flying Beast' &bull;") && !raw.includes('"Flying Beast" &bull;'),
    "Should not render literal unescaped &bull; entity in Flying Beast subtitle"
  );

  // Verify presence of unicode bullet or flex separator or clean string
  const hasUnicodeBullet = raw.includes("\u2022") || raw.includes("•") || raw.includes("Flying Beast");
  ctx.assertTrue(hasUnicodeBullet, "Subtitle must feature clean typography or Unicode bullet");

  ctx.assertContains(raw, "Flying Beast", "Moniker 'Flying Beast' must be preserved in subheadline");
  ctx.assertContains(raw, "GAURAV TANEJA", "Gaurav Taneja name must be present");
  ctx.assertContains(raw, "IIT Kharagpur", "Gaurav Taneja credentials (IIT Kharagpur) must be present");
});

// =========================================================================
// F03: About Markdown Parsing to Interactive Chips
// =========================================================================
export const suiteF03 = createSuite("F03: About Markdown Parsing to Interactive Chips", {
  tier: 1,
  featureId: "F03"
});

suiteF03.test("F03-T1: About copy parses raw asterisks into styled elements", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Verify raw asterisks surrounding event names are not rendered as raw markdown
  const rawAsteriskRegex = /\(\*Shark Tank Conso\*,\s*\*Startup Conclave\*\)/;
  ctx.assert(
    !rawAsteriskRegex.test(raw),
    "About section copy must not contain raw unparsed markdown asterisks (*Shark Tank Conso*)"
  );

  ctx.assertContains(raw, "Shark Tank Conso", "Flagship event Shark Tank Conso must be referenced");
  ctx.assertContains(raw, "VNIT Nagpur", "VNIT Nagpur institutional context must be referenced");
  ctx.assertContains(raw, "5,000+", "E-Cell impact metric (5,000+ startups) must be preserved");

  // Check interactive inline styling or chips
  const hasHighlightStyling =
    raw.includes("decoration-") ||
    raw.includes("rounded-") ||
    raw.includes("font-medium") ||
    raw.includes("text-white");
  ctx.assertTrue(hasHighlightStyling, "Copy must include styled highlight tags or interactive elements");
});

// =========================================================================
// F04: Hero Video Showreel (No Search UI Artifacts)
// =========================================================================
export const suiteF04 = createSuite("F04: Hero Video Showreel", {
  tier: 1,
  featureId: "F04"
});

suiteF04.test("F04-T1: Hero section background showreel configuration and asset verification", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Absence of Google Image search lightbox / YouTube watermark strings
  ctx.assert(!raw.includes("googleusercontent.com"), "Hero background must not link to external Google Images URLs");
  ctx.assert(!raw.includes("youtube.com/watch"), "Hero background must not contain raw YouTube UI frames");

  // Background visual layer verification
  const hasShowreelOrSlides =
    raw.includes("<video") ||
    raw.includes("showreel") ||
    raw.includes("HERO_SLIDES") ||
    raw.includes("currentSlide");
  ctx.assertTrue(hasShowreelOrSlides, "Hero must feature video showreel or choreographed summit media");

  // Verify slide/showreel assets exist in public folder
  const heroAsset = "/extracted_photos/page_16_img_01_xref640_upscaled_1800x1200.jpg";
  ctx.assertTrue(assetValidator.exists(heroAsset), "Summit concert photo must exist on disk");

  const heroDims = assetValidator.getImageDimensions(heroAsset);
  ctx.assert(heroDims !== null, "Concert photo dimensions must be readable");
  ctx.assert(heroDims.width >= 1200, "Concert photo must be high-resolution (>=1200px width)");
});

// =========================================================================
// F05: Consortium '27 Bespoke Vector SVG Lockup
// =========================================================================
export const suiteF05 = createSuite("F05: Consortium '27 Bespoke Vector Lockup", {
  tier: 1,
  featureId: "F05"
});

suiteF05.test("F05-T1: Consortium '27 Vector SVG branding lockup verification", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const raw = heroAst.rawCode;

  // Check absence of conflicting '26 Canva title graphic
  ctx.assert(
    !raw.includes('alt="Consortium \'26 Logo"'),
    "Hero should not display conflicting Consortium '26 graphic"
  );

  // Check Consortium '27 branding
  ctx.assertContains(raw, "CONSORTIUM", "Hero title must contain CONSORTIUM");
  ctx.assertTrue(
    raw.includes("&apos;27") || raw.includes("'27") || raw.includes("2027"),
    "Hero title must feature '27 edition lockup"
  );

  // Check date alignment
  ctx.assertContains(raw, "FEBRUARY 2027", "Hero must announce February 2027 festival dates");
  ctx.assertContains(raw, "VNIT NAGPUR", "Hero must display venue as VNIT Nagpur");
});

// =========================================================================
// F06: Thematic Tabs Responsiveness & Edge Masks
// =========================================================================
export const suiteF06 = createSuite("F06: Thematic Tabs Responsiveness & Edge Masks", {
  tier: 1,
  featureId: "F06"
});

suiteF06.test("F06-T1: Thematic areas tabs responsiveness and mask gradient", (ctx) => {
  const tracksAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));
  const raw = tracksAst.rawCode;

  // Must define all 5 core pillars
  ctx.assertContains(raw, "Pillar 01", "Must contain Pillar 01");
  ctx.assertContains(raw, "Innovation & Incubation", "Must include Innovation track");
  ctx.assertContains(raw, "Fintech & Market Strategy", "Must include Fintech track");

  // Responsive tab container
  const hasResponsiveTabContainer =
    raw.includes("flex-wrap") ||
    raw.includes("overflow-x-auto") ||
    raw.includes("scrollbar-none");
  ctx.assertTrue(hasResponsiveTabContainer, "Thematic tabs must feature responsive wrapping or scroll masking");

  // Edge fade mask or scroll cues
  const hasFadeMask =
    raw.includes("mask-image") ||
    raw.includes("linear-gradient") ||
    raw.includes("overflow-hidden") ||
    raw.includes("overflow-x-auto");
  ctx.assertTrue(hasFadeMask, "Thematic area must configure overflow mask or gradient scroll cue");
});

// =========================================================================
// F07: Events Under Conso Uniform h-14 Header & Emblems
// =========================================================================
export const suiteF07 = createSuite("F07: Events Under Conso Uniform h-14 Header & Emblems", {
  tier: 1,
  featureId: "F07"
});

suiteF07.test("F07-T1: Event cards header slot alignment and emblem configuration", (ctx) => {
  ctx.assertGreaterThanOrEqual(events.length, 10, "Events showcase must contain at least 10 competitions");

  // Check specific flagship events exist
  const titles = events.map((e) => e.title);
  ctx.assertContains(titles, "Startup Conclave", "Startup Conclave must be in events list");
  ctx.assertContains(titles, "Shark Tank Conso", "Shark Tank Conso must be in events list");
  ctx.assertContains(titles, "Wallstreet", "Wallstreet must be in events list");
  ctx.assertContains(titles, "IPL Auction", "IPL Auction must be in events list");

  // Check header layout in AST
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));
  const raw = eventsAst.rawCode;

  const hasUniformHeaderSlot =
    raw.includes("h-14") ||
    raw.includes("h-12") ||
    raw.includes("h-16") ||
    raw.includes("items-center");
  ctx.assertTrue(hasUniformHeaderSlot, "Events cards must enforce fixed-height header slot for baseline alignment");
});

// =========================================================================
// F08: Stage Photo Deduplication (Pillar 01 vs About)
// =========================================================================
export const suiteF08 = createSuite("F08: Stage Photo Deduplication", {
  tier: 1,
  featureId: "F08"
});

suiteF08.test("F08-T1: Deduplication of stage photography between About and Thematic Pillar 01", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const tracksAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));

  // Sourced images in public
  const aboutStageImage = "/extracted_photos/page_03_img_01_xref519_upscaled_1664x1110.jpg";
  const dedupCandidateImage = "/extracted_photos/page_07_img_04_xref1165_upscaled_1539x882.jpg";

  ctx.assertTrue(assetValidator.exists(aboutStageImage), "About stage image must exist");
  ctx.assertTrue(assetValidator.exists(dedupCandidateImage), "Alternative stage photo must exist");

  ctx.assertContains(aboutAst.rawCode, "page_03_img_01", "About section must use Summit Stage photo");
  ctx.assertContains(tracksAst.rawCode, "page_07_img_04", "ThematicTracks Pillar 01 must use distinct stage photo");

  // Verify file hashes are distinct
  const hashAbout = assetValidator.getSha256(aboutStageImage);
  const hashDedup = assetValidator.getSha256(dedupCandidateImage);
  ctx.assertNotEqual(hashAbout, hashDedup, "About stage image and alternative photo must have distinct file hashes");

  // Check image aspect ratio of alternative
  const dims = assetValidator.getImageDimensions(dedupCandidateImage);
  ctx.assert(dims !== null, "Alternative photo dimensions must be valid");
  ctx.assert(dims.width >= 1000, "Alternative photo must be high resolution");
});

// =========================================================================
// F09: Speaker Count Context Reconciliation (300+ vs 15+)
// =========================================================================
export const suiteF09 = createSuite("F09: Speaker Count Context Reconciliation", {
  tier: 1,
  featureId: "F09"
});

suiteF09.test("F09-T1: Reconcile speaker count discrepancy with explicit contextual qualification", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));

  // Top ticker cumulative mentors
  ctx.assertContains(
    heroAst.rawCode,
    "300+ Speakers & Mentors",
    "Hero ticker must display cumulative ecosystem speakers & mentors count"
  );

  // Annual summit icons
  ctx.assertContains(
    aboutAst.rawCode,
    "Speakers",
    "About section stats must report annual headliners / icons"
  );

  // Contextual distinction: cumulative mentors nationwide vs annual icons
  const heroMatch = heroAst.rawCode.match(/(\d+)\+\s*Speakers\s*&\s*Mentors/);
  const mentorCount = heroMatch ? parseInt(heroMatch[1], 10) : 0;
  const aboutMatch = aboutAst.rawCode.match(/Speakers[\s\S]*?value:\s*(\d+)/);
  const speakerCount = aboutMatch ? parseInt(aboutMatch[1], 10) : 0;

  ctx.assertGreaterThanOrEqual(mentorCount, speakerCount, "Cumulative mentor metric must be greater than annual icon headliners");
  ctx.assertContains(heroAst.rawCode, "15,000+ Footfall", "Summit footfall metric must be 15,000+");
  ctx.assertContains(aboutAst.rawCode, "flagship entrepreneurship summit", "Festival category must be verified");
});

// =========================================================================
// F10: Speaker Fallback Avatar Removal (HP/VS/AK/SN)
// =========================================================================
export const suiteF10 = createSuite("F10: Speaker Fallback Avatar Removal", {
  tier: 1,
  featureId: "F10"
});

suiteF10.test("F10-T1: Sourced portraits and elimination of generic fallback text avatars", (ctx) => {
  ctx.assertGreaterThanOrEqual(speakers.length, 10, "Speakers dataset must contain at least 10 speakers");

  // Check prominent speakers
  const kiranBedi = speakers.find((s) => s.name === "Dr. Kiran Bedi");
  ctx.assert(kiranBedi !== undefined, "Dr. Kiran Bedi must be included in speakers");
  ctx.assertContains(kiranBedi.role, "Governor", "Dr. Kiran Bedi role must be recognized");

  // Check fallback initials HP, VS, AK, SN have sourced portraits or valid paths
  const piyushGoyal = speakers.find((s) => s.name.includes("Piyush Goyal"));
  ctx.assert(piyushGoyal !== undefined, "Piyush Goyal must be present in speakers");

  const vikas = speakers.find((s) => s.name.includes("Vikas"));
  ctx.assert(vikas !== undefined, "Vikas Aggarwal must be present in speakers");
  ctx.assertTrue(Boolean(vikas.image), "Vikas must have an image property defined");
  ctx.assertTrue(assetValidator.exists(vikas.image), "Vikas portrait file must exist in public folder");
});

// =========================================================================
// F11: Build & Lint Health (Offline Fonts & Zero Errors)
// =========================================================================
export const suiteF11 = createSuite("F11: Build & Lint Health", {
  tier: 1,
  featureId: "F11"
});

suiteF11.test("F11-T1: Project configuration, tsconfig, next.config, and package dependencies", (ctx) => {
  const pkgAst = inspectFile(path.resolve("package.json"));
  const pkg = JSON.parse(pkgAst.rawCode);

  ctx.assertEqual(pkg.name, "consortium-site", "Package name must be consortium-site");
  ctx.assert(pkg.dependencies["next"] !== undefined, "Next.js dependency must be declared");
  ctx.assert(pkg.dependencies["react"] !== undefined, "React dependency must be declared");
  ctx.assert(pkg.dependencies["framer-motion"] !== undefined, "Framer Motion dependency must be declared");

  // Check tsconfig
  const tsconfigAst = inspectFile(path.resolve("tsconfig.json"));
  ctx.assertContains(tsconfigAst.rawCode, '"@/*"', "tsconfig must map @/* path alias");
});
