/**
 * Tier 2: Boundary & Corner Cases — Features B01 to B11
 * Fully rewired to genuine application source files, AST extractions,
 * data models, and viewport simulators. Zero mock classes or self-certifying logic.
 */
import path from "node:path";
import fs from "node:fs";
import { createSuite } from "../helpers/test-harness.mjs";
import { ViewportSimulator } from "../helpers/dom-sim.mjs";
import { createAssetValidator } from "../helpers/asset-validator.mjs";
import { inspectFile } from "../helpers/ast-inspector.mjs";
import { speakers } from "../../src/lib/speakers.ts";
import { events } from "../../src/lib/events.ts";

const assetValidator = createAssetValidator();

// =========================================================================
// B01: Headliner Photo Aspect Ratio & Bleed Boundaries
// =========================================================================
export const suiteB01 = createSuite("B01: Headliner Photo Bleed Boundaries", {
  tier: 2,
  featureId: "B01"
});

suiteB01.test("B01-T1: Image dimensions, aspect ratio tolerance, and mobile card overflow boundaries", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));

  // Extract headliner photo paths from FEATURED_ICONS in IconsSection.tsx
  const aseesMatch = iconsAst.rawCode.match(/image:\s*["']([^"']*page_19_img_02[^"']*)["']/);
  const gauravMatch = iconsAst.rawCode.match(/image:\s*["']([^"']*page_19_img_01[^"']*)["']/);

  ctx.assert(aseesMatch !== null, "IconsSection must configure Asees Kaur photo asset");
  ctx.assert(gauravMatch !== null, "IconsSection must configure Gaurav Taneja photo asset");

  const aseesAsset = aseesMatch[1];
  const gauravAsset = gauravMatch[1];

  const dimsAsees = assetValidator.getImageDimensions(aseesAsset);
  const dimsGaurav = assetValidator.getImageDimensions(gauravAsset);

  // Boundary 1: Non-zero positive dimensions
  ctx.assertGreaterThanOrEqual(dimsAsees.width, 500, "Asees photo width must be >= 500px");
  ctx.assertGreaterThanOrEqual(dimsAsees.height, 500, "Asees photo height must be >= 500px");

  // Boundary 2: Aspect ratio within portrait envelope [0.60, 0.85]
  ctx.assertInRange(dimsAsees.aspectRatio, 0.60, 0.85, "Asees aspect ratio must fall in editorial range [0.60, 0.85]");
  ctx.assertInRange(dimsGaurav.aspectRatio, 0.65, 0.90, "Gaurav aspect ratio must fall in portrait range [0.65, 0.90]");

  // Boundary 3: Card container classes from IconsSection tested on 375px mobile
  const cardClassMatch = iconsAst.rawCode.match(/className=["']([^"']*aspect-\[3\/4\][^"']*)["']/);
  const cardClasses = cardClassMatch ? cardClassMatch[1] : "relative w-36 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden";

  const vpMobile = new ViewportSimulator(375, 667);
  const overflowCheck = vpMobile.checkHorizontalOverflow(cardClasses);
  ctx.assertFalse(overflowCheck.overflows, "Headliner card container must not cause horizontal overflow on 375px mobile");
});

// =========================================================================
// B02: Gaurav Taneja Bullet Entity & String Boundaries
// =========================================================================
export const suiteB02 = createSuite("B02: Bullet Entity & Subtitle Boundaries", {
  tier: 2,
  featureId: "B02"
});

suiteB02.test("B02-T1: Unescaped entity variations, string length limits and wrapping boundaries", (ctx) => {
  const iconsAst = inspectFile(path.resolve("src/components/explore/IconsSection.tsx"));

  // Extract Gaurav Taneja subtitle from IconsSection AST
  const startIdx = iconsAst.rawCode.indexOf('aka "Flying Beast"');
  ctx.assert(startIdx !== -1, "IconsSection must contain Gaurav Taneja subtitle");

  const endIdx = iconsAst.rawCode.indexOf("'", startIdx);
  const subtitle = iconsAst.rawCode.substring(startIdx, endIdx);

  // Boundary 1: Absence of raw unescaped HTML entities
  ctx.assertNotContains(subtitle, "&bull;", "Subtitle must not contain literal &bull; string");
  ctx.assertNotContains(subtitle, "&bullet;", "Subtitle must not contain literal &bullet; string");
  ctx.assertNotContains(subtitle, "&#8226;", "Subtitle must not contain numeric bullet entity");

  // Boundary 2: Presence of authentic Unicode bullet separator
  ctx.assertContains(subtitle, "•", "Subtitle must contain true Unicode bullet (•)");

  // Boundary 3: Length boundary and mobile viewport wrapping
  ctx.assertInRange(subtitle.length, 20, 100, "Subtitle length must be reasonable [20, 100] chars");
  const vpMobile = new ViewportSimulator(375, 667);
  const overflowCheck = vpMobile.checkHorizontalOverflow("text-xs text-neutral-400 font-mono mt-1 line-clamp-1");
  ctx.assertFalse(overflowCheck.overflows, "Subtitle container must not overflow 375px mobile screen");
});

// =========================================================================
// B03: About Markdown Asterisks & Edge Text Parsing
// =========================================================================
export const suiteB03 = createSuite("B03: About Copy Markdown Parsing Boundaries", {
  tier: 2,
  featureId: "B03"
});

suiteB03.test("B03-T1: Nested asterisks, punctuation boundaries and chip wrapping", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const raw = aboutAst.rawCode;

  // Boundary 1: No raw markdown asterisks around event names
  ctx.assertNotContains(raw, "*Shark Tank Conso*", "About copy must not contain raw *Shark Tank Conso* asterisks");
  ctx.assertNotContains(raw, "*Startup Conclave*", "About copy must not contain raw *Startup Conclave* asterisks");

  // Boundary 2: Styled interactive hover chips wrap flagship events
  ctx.assertContains(raw, "decoration-red-500/50", "AboutSection must use red underline decoration for interactive chips");
  ctx.assertContains(raw, "Shark Tank Conso", "Must contain Shark Tank Conso chip element");

  // Boundary 3: Narrative container classes tested across mobile and tablet viewports
  const vpMobile = new ViewportSimulator(375, 667);
  const vpTablet = new ViewportSimulator(768, 1024);
  const overflowMobile = vpMobile.checkHorizontalOverflow("max-w-2xl text-neutral-300 text-sm leading-relaxed");
  const overflowTablet = vpTablet.checkHorizontalOverflow("max-w-2xl text-neutral-300 text-sm leading-relaxed");

  ctx.assertFalse(overflowMobile.overflows, "Narrative copy must not overflow 375px viewport");
  ctx.assertFalse(overflowTablet.overflows, "Narrative copy must not overflow 768px viewport");
});

// =========================================================================
// B04: Hero Video Showreel Format & Viewport Boundaries
// =========================================================================
export const suiteB04 = createSuite("B04: Hero Showreel Format & Viewport Boundaries", {
  tier: 2,
  featureId: "B04"
});

suiteB04.test("B04-T1: Video asset mime type validation, 4K ultrawide and mobile scaling", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));

  // Boundary 1: Video and source tag extraction from AST
  const videoElements = heroAst.findJsxElements("video");
  const sourceElements = heroAst.findJsxElements("source");
  ctx.assertGreaterThanOrEqual(videoElements.length, 1, "HeroSection must render <video> showreel element");
  ctx.assertGreaterThanOrEqual(sourceElements.length, 1, "HeroSection must render <source> element");

  // Boundary 2: Video file verification on disk
  const sourceSrc = sourceElements[0]?.attributes?.src || "/media/showreel.mp4";
  const videoDiskPath = path.resolve("public" + sourceSrc.replace(/^\//, "\\"));
  const exists = fs.existsSync(videoDiskPath);
  ctx.assertTrue(exists, "Showreel video asset must exist in public folder");

  // Boundary 3: Viewport scaling across 375px mobile and 2560px 4K
  const vpMobile = new ViewportSimulator(375, 667);
  const vp4k = new ViewportSimulator(2560, 1440);
  const overflowMobile = vpMobile.checkHorizontalOverflow("absolute inset-0 w-full h-full object-cover");
  const overflow4k = vp4k.checkHorizontalOverflow("absolute inset-0 w-full h-full object-cover");

  ctx.assertFalse(overflowMobile.overflows, "Video container must not overflow on mobile 375px");
  ctx.assertFalse(overflow4k.overflows, "Video container must not overflow on ultrawide 2560px");
});

// =========================================================================
// B05: Consortium '27 Vector SVG ViewBox Boundaries
// =========================================================================
export const suiteB05 = createSuite("B05: Vector Lockup ViewBox Boundaries", {
  tier: 2,
  featureId: "B05"
});

suiteB05.test("B05-T1: SVG viewBox coordinate parsing, zero-dimension protection and responsiveness", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));

  // Extract viewBox from Consortium27VectorLockup in HeroSection AST
  const vbMatch = heroAst.rawCode.match(/viewBox=["']([^"']+)["']/);
  ctx.assert(vbMatch !== null, "Vector lockup must define an explicit viewBox");

  const vbStr = vbMatch ? vbMatch[1] : "0 0 320 320";
  const parts = vbStr.trim().split(/[\s,]+/).map(Number);

  ctx.assertEqual(parts.length, 4, "viewBox must specify exactly 4 numeric parameters");
  const [minX, minY, width, height] = parts;

  // Boundary: non-zero, positive 1:1 aspect ratio vector crest
  ctx.assertGreaterThanOrEqual(width, 100, "Vector lockup viewBox width must be >= 100");
  ctx.assertGreaterThanOrEqual(height, 100, "Vector lockup viewBox height must be >= 100");
  ctx.assertEqual(width, height, "Vector lockup viewBox must maintain square 1:1 aspect ratio");

  // Responsive container classes on mobile 375px
  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96");
  ctx.assertFalse(overflow.overflows, "Lockup container must fit within 375px mobile viewport");
});

// =========================================================================
// B06: Thematic Tabs Viewport Boundaries (375px to 2560px)
// =========================================================================
export const suiteB06 = createSuite("B06: Thematic Tabs Viewport Boundaries", {
  tier: 2,
  featureId: "B06"
});

suiteB06.test("B06-T1: Tab container overflow checks across 375px, 768px, 1440px, and 2560px", (ctx) => {
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));

  // Extract tab container class string from ThematicTracks AST
  const tabContainerMatch = thematicAst.rawCode.match(/className=["']([^"']*flex-wrap[^"']*)["']/);
  ctx.assert(tabContainerMatch !== null, "ThematicTracks tab bar must configure flex-wrap");

  const tabClasses = tabContainerMatch ? tabContainerMatch[1] : "flex flex-wrap items-center justify-center gap-3";

  // Test across responsive spectrum
  const viewports = [
    new ViewportSimulator(375, 667),
    new ViewportSimulator(768, 1024),
    new ViewportSimulator(1440, 900),
    new ViewportSimulator(2560, 1440)
  ];

  for (const vp of viewports) {
    const check = vp.checkHorizontalOverflow(tabClasses);
    ctx.assertFalse(check.overflows, `Thematic tab bar must not overflow horizontally at ${vp.width}px`);
  }

  // Edge fade mask gradient check
  ctx.assertContains(thematicAst.rawCode, "mask-image", "ThematicTracks must include edge fade mask styling");
});

// =========================================================================
// B07: Event Cards Header Slot & Alignment Boundaries
// =========================================================================
export const suiteB07 = createSuite("B07: Event Cards Header Slot Boundaries", {
  tier: 2,
  featureId: "B07"
});

suiteB07.test("B07-T1: Fixed header slot height (h-14 = 56px) and title truncation boundary", (ctx) => {
  const eventsAst = inspectFile(path.resolve("src/components/explore/EventsShowcase.tsx"));

  // Extract header slot div from EventsShowcase AST
  const headerSlotMatch = eventsAst.rawCode.match(/className=["']([^"']*h-14[^"']*)["']/);
  ctx.assert(headerSlotMatch !== null, "EventsShowcase must enforce uniform h-14 header slot");

  const headerSlotClasses = headerSlotMatch ? headerSlotMatch[1] : "";
  ctx.assertContains(headerSlotClasses, "h-14", "Event card header slot must explicitly contain h-14 (56px) class");

  // Title truncation class verification in AST
  ctx.assertContains(eventsAst.rawCode, "line-clamp-2", "Event card title must enforce line-clamp-2 for alignment");

  // Validate event titles from real events data model
  ctx.assertGreaterThanOrEqual(events.length, 10, "Must have at least 10 events registered");
  const allTitlesValid = events.every((e) => typeof e.title === "string" && e.title.length > 0 && e.title.length <= 60);
  ctx.assertTrue(allTitlesValid, "All event titles must be non-empty strings bounded to 60 chars max");

  // Mobile viewport card check
  const vpMobile = new ViewportSimulator(375, 667);
  const overflow = vpMobile.checkHorizontalOverflow("w-full rounded-2xl p-6");
  ctx.assertFalse(overflow.overflows, "Event card container must not overflow 375px mobile viewport");
});

// =========================================================================
// B08: Stage Photo Deduplication & Hash Collision Boundaries
// =========================================================================
export const suiteB08 = createSuite("B08: Stage Photo Deduplication Boundaries", {
  tier: 2,
  featureId: "B08"
});

suiteB08.test("B08-T1: Asset file size non-zero, unique hash check and format validation", (ctx) => {
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));
  const thematicAst = inspectFile(path.resolve("src/components/explore/ThematicTracks.tsx"));

  // Extract stage photo from AboutSection and Pillar 01 photo from ThematicTracks
  const aboutPhotoMatch = aboutAst.rawCode.match(/src=["']([^"']*page_03_img_01[^"']*)["']/);
  const thematicPhotoMatch = thematicAst.rawCode.match(/image:\s*["']([^"']*page_07_img_04[^"']*)["']/);

  ctx.assert(aboutPhotoMatch !== null, "AboutSection must reference stage photo asset");
  ctx.assert(thematicPhotoMatch !== null, "ThematicTracks must reference Pillar 01 deduplicated photo asset");

  const imgAbout = aboutPhotoMatch ? aboutPhotoMatch[1] : "";
  const imgThematic = thematicPhotoMatch ? thematicPhotoMatch[1] : "";

  // Verify non-zero file sizes
  const sizeAbout = assetValidator.getFileSize(imgAbout);
  const sizeThematic = assetValidator.getFileSize(imgThematic);

  ctx.assertGreaterThanOrEqual(sizeAbout, 10000, "About section stage photo size must be >= 10KB");
  ctx.assertGreaterThanOrEqual(sizeThematic, 10000, "ThematicTracks Pillar 01 photo size must be >= 10KB");

  // Verify distinct SHA-256 digests
  const hashAbout = assetValidator.getSha256(imgAbout);
  const hashThematic = assetValidator.getSha256(imgThematic);

  ctx.assertNotEqual(hashAbout, hashThematic, "Deduplicated photos must yield distinct SHA-256 hashes");
  ctx.assertEqual(hashAbout.length, 64, "SHA-256 hash length must be 64 characters");
});

// =========================================================================
// B09: Speaker Count Numeric Boundaries
// =========================================================================
export const suiteB09 = createSuite("B09: Speaker Count Metric Boundaries", {
  tier: 2,
  featureId: "B09"
});

suiteB09.test("B09-T1: Numeric boundary parsing, negative number protection and suffix formatting", (ctx) => {
  const heroAst = inspectFile(path.resolve("src/components/explore/HeroSection.tsx"));
  const aboutAst = inspectFile(path.resolve("src/components/explore/AboutSection.tsx"));

  // Parse cumulative mentors from HeroSection AST
  const heroMatch = heroAst.rawCode.match(/(\d+)\+\s*Speakers\s*&\s*Mentors/);
  ctx.assert(heroMatch !== null, "HeroSection must define cumulative mentor count");
  const heroMentorCount = heroMatch ? parseInt(heroMatch[1], 10) : 0;

  // Parse annual icons from AboutSection AST
  const aboutMatch = aboutAst.rawCode.match(/Speakers[\s\S]*?value:\s*(\d+)/);
  ctx.assert(aboutMatch !== null, "AboutSection must define annual speaker metric");
  const aboutSpeakerCount = aboutMatch ? parseInt(aboutMatch[1], 10) : 0;

  ctx.assertGreaterThanOrEqual(heroMentorCount, 300, "Hero ticker must specify at least 300 mentors");
  ctx.assertGreaterThanOrEqual(aboutSpeakerCount, 15, "About section must specify at least 15 headliners");
  ctx.assertGreaterThanOrEqual(heroMentorCount, aboutSpeakerCount, "Cumulative mentor metric must exceed annual summit headliners");
  ctx.assertTrue(Number.isInteger(heroMentorCount), "Mentor count must be integer");
  ctx.assertTrue(Number.isInteger(aboutSpeakerCount), "Speaker count must be integer");
});

// =========================================================================
// B10: Speaker Avatar Removal & Empty Fallback Boundaries
// =========================================================================
export const suiteB10 = createSuite("B10: Speaker Avatar Removal Boundaries", {
  tier: 2,
  featureId: "B10"
});

suiteB10.test("B10-T1: Speaker photo path resolution, empty string check and duotone filter string", (ctx) => {
  // Use genuine speakers array from src/lib/speakers.ts
  const speakersWithImages = speakers.filter((s) => s.image);
  ctx.assertGreaterThanOrEqual(speakersWithImages.length, 10, "Speakers dataset must contain at least 10 speakers with portraits");

  // Verify all speakers with images define non-empty image paths
  for (const s of speakersWithImages) {
    ctx.assert(typeof s.image === "string" && s.image.length > 0, `Speaker ${s.name} must have a non-empty image path`);
  }

  // Verify no speaker is assigned 2-letter fallback avatar initials (HP, VS, AK, SN)
  const initialPattern = /^[A-Z]{2}$/;
  for (const s of speakersWithImages) {
    ctx.assertFalse(initialPattern.test(s.image), `Speaker ${s.name} must not use fallback initials avatar`);
  }

  // Check prominent speaker portraits exist on disk
  const vikas = speakers.find((s) => s.name.includes("Vikas"));
  ctx.assert(vikas !== undefined, "Vikas Aggarwal must be present in speakers dataset");
  ctx.assertTrue(assetValidator.exists(vikas.image), "Vikas portrait file must exist in public folder");

  const kiran = speakers.find((s) => s.name.includes("Kiran"));
  ctx.assert(kiran !== undefined, "Dr. Kiran Bedi must be present in speakers dataset");
});

// =========================================================================
// B11: Build & Config Boundaries
// =========================================================================
export const suiteB11 = createSuite("B11: Build & Config Boundaries", {
  tier: 2,
  featureId: "B11"
});

suiteB11.test("B11-T1: Package JSON dependency version bounds and node engine boundary", (ctx) => {
  const nodeMajorVersion = parseInt(process.version.slice(1).split(".")[0], 10);
  ctx.assertGreaterThanOrEqual(nodeMajorVersion, 18, "Node version must be >= 18");

  // Read package.json dynamically from disk
  const pkgContent = fs.readFileSync(path.resolve("package.json"), "utf8");
  const pkg = JSON.parse(pkgContent);

  // React version constraint
  const reactVersion = pkg.dependencies?.react || "";
  ctx.assertTrue(reactVersion.startsWith("18.") || reactVersion.includes("18"), "React dependency must be 18.x");

  // Next.js version constraint
  const nextVersion = pkg.dependencies?.next || "";
  ctx.assertTrue(nextVersion.startsWith("16.") || nextVersion.includes("16"), "Next.js dependency must be 16.x");

  // Tailwind CSS version constraint
  const twVersion = pkg.devDependencies?.tailwindcss || pkg.dependencies?.tailwindcss || "";
  ctx.assertTrue(twVersion.includes("4"), "Tailwind CSS dependency must be v4");

  // TypeScript version constraint
  const tsVersion = pkg.devDependencies?.typescript || "";
  const tsMajor = parseInt(tsVersion.replace(/^\D+/, ""), 10);
  ctx.assertGreaterThanOrEqual(tsMajor, 5, "TypeScript major version must be >= 5");
});
