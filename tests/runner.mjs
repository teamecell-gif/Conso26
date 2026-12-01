#!/usr/bin/env node
/**
 * Master Test Runner for Consortium '27 Web Platform Overhaul
 *
 * Supports:
 *   - node tests/runner.mjs
 *   - npm test
 *   - CLI flags: --tier=1, --tier=2, --tier=3, --tier=4 (or combined --tier=1,2)
 *   - CLI flag: --filter=<text>
 *   - CLI flag: --json
 *
 * Emits clean formatted summary table and exits 0 on all pass, 1 on any failure.
 */

import process from "node:process";

// ---------------------------------------------------------------------------
// 1. Import Test Suites across Tiers 1 to 4
// ---------------------------------------------------------------------------
import {
  suiteF01, suiteF02, suiteF03, suiteF04, suiteF05,
  suiteF06, suiteF07, suiteF08, suiteF09, suiteF10, suiteF11
} from "./tier1-feature-coverage/glitch-fixes-f01-f11.test.mjs";

import {
  suiteF12, suiteF13, suiteF14, suiteF15,
  suiteF16, suiteF17, suiteF18, suiteF19
} from "./tier1-feature-coverage/visual-architecture-f12-f19.test.mjs";

import {
  suiteF20, suiteF21, suiteF22, suiteF23,
  suiteF24, suiteF25, suiteF26
} from "./tier1-feature-coverage/component-ux-f20-f26.test.mjs";

import {
  suiteF27, suiteF28, suiteF29, suiteF30,
  suiteF31, suiteF32, suiteF33
} from "./tier1-feature-coverage/motion-engineering-f27-f33.test.mjs";

import {
  suiteB01, suiteB02, suiteB03, suiteB04, suiteB05,
  suiteB06, suiteB07, suiteB08, suiteB09, suiteB10, suiteB11
} from "./tier2-boundary-corners/bva-glitches-b01-b11.test.mjs";

import {
  suiteB12, suiteB13, suiteB14, suiteB15,
  suiteB16, suiteB17, suiteB18, suiteB19
} from "./tier2-boundary-corners/bva-architecture-b12-b19.test.mjs";

import {
  suiteB20, suiteB21, suiteB22, suiteB23,
  suiteB24, suiteB25, suiteB26
} from "./tier2-boundary-corners/bva-components-b20-b26.test.mjs";

import {
  suiteB27, suiteB28, suiteB29, suiteB30,
  suiteB31, suiteB32, suiteB33
} from "./tier2-boundary-corners/bva-motion-b27-b33.test.mjs";

import { suiteTier3 } from "./tier3-cross-feature/pairwise-interactions.test.mjs";
import { suiteTier4 } from "./tier4-application-scenarios/attendee-journeys.test.mjs";

// ---------------------------------------------------------------------------
// 2. Parse CLI Arguments
// ---------------------------------------------------------------------------
const args = process.argv.slice(2);
let selectedTiers = [1, 2, 3, 4]; // Default to all tiers
let filterText = null;
let outputJson = false;

for (const arg of args) {
  if (arg.startsWith("--tier=")) {
    const tierVal = arg.split("=")[1];
    selectedTiers = tierVal.split(",").map((t) => parseInt(t.trim(), 10)).filter(Boolean);
  } else if (arg.startsWith("--filter=")) {
    filterText = arg.split("=")[1].toLowerCase();
  } else if (arg === "--json") {
    outputJson = true;
  }
}

// ---------------------------------------------------------------------------
// 3. Assemble Active Suites
// ---------------------------------------------------------------------------
const tier1Suites = [
  suiteF01, suiteF02, suiteF03, suiteF04, suiteF05,
  suiteF06, suiteF07, suiteF08, suiteF09, suiteF10, suiteF11,
  suiteF12, suiteF13, suiteF14, suiteF15,
  suiteF16, suiteF17, suiteF18, suiteF19,
  suiteF20, suiteF21, suiteF22, suiteF23,
  suiteF24, suiteF25, suiteF26,
  suiteF27, suiteF28, suiteF29, suiteF30,
  suiteF31, suiteF32, suiteF33
];

const tier2Suites = [
  suiteB01, suiteB02, suiteB03, suiteB04, suiteB05,
  suiteB06, suiteB07, suiteB08, suiteB09, suiteB10, suiteB11,
  suiteB12, suiteB13, suiteB14, suiteB15,
  suiteB16, suiteB17, suiteB18, suiteB19,
  suiteB20, suiteB21, suiteB22, suiteB23,
  suiteB24, suiteB25, suiteB26,
  suiteB27, suiteB28, suiteB29, suiteB30,
  suiteB31, suiteB32, suiteB33
];

const allSuites = [];
if (selectedTiers.includes(1)) allSuites.push(...tier1Suites);
if (selectedTiers.includes(2)) allSuites.push(...tier2Suites);
if (selectedTiers.includes(3)) allSuites.push(suiteTier3);
if (selectedTiers.includes(4)) allSuites.push(suiteTier4);

const filteredSuites = filterText
  ? allSuites.filter((s) => s.name.toLowerCase().includes(filterText))
  : allSuites;

// ---------------------------------------------------------------------------
// 4. Execute Suites & Collect Metrics
// ---------------------------------------------------------------------------
async function main() {
  // Validate that at least one test suite matched the CLI criteria
  if (filteredSuites.length === 0) {
    if (outputJson) {
      console.log(
        JSON.stringify(
          {
            selectedTiers,
            filterText,
            totalSuites: 0,
            totalAssertions: 0,
            totalPassed: 0,
            totalFailed: 1,
            totalDuration: 0,
            status: "FAILED",
            error: "No test suites matched the specified criteria (selected tiers / filter)."
          },
          null,
          2
        )
      );
    } else {
      console.error("");
      console.error("========================================================================================================");
      console.error("  ❌ ERROR: No test suites matched the specified criteria!");
      console.error("========================================================================================================");
      console.error(`   Active Tiers: [${selectedTiers.join(", ")}]`);
      if (filterText) {
        console.error(`   Filter Query: "${filterText}"`);
      }
      console.error("   Available Tiers: 1, 2, 3, 4");
      console.error("   Please verify tier numbers and filter query spelling.");
      console.error("========================================================================================================");
      console.error("");
    }
    process.exit(1);
  }

  const runnerStartTime = Date.now();
  const results = [];
  let totalAssertions = 0;
  let totalPassed = 0;
  let totalFailed = 0;
  const failureDetails = [];

  for (const suite of filteredSuites) {
    const res = await suite.run();
    results.push(res);
    totalAssertions += res.assertions;
    totalPassed += res.passed;
    totalFailed += res.failed;

    if (res.errors && res.errors.length > 0) {
      for (const err of res.errors) {
        failureDetails.push({
          suiteName: res.name,
          tier: res.tier,
          ...err
        });
      }
    }
  }

  const totalDuration = Date.now() - runnerStartTime;

  // -------------------------------------------------------------------------
  // 5. Output Reporting
  // -------------------------------------------------------------------------
  if (outputJson) {
    console.log(
      JSON.stringify(
        {
          selectedTiers,
          totalSuites: filteredSuites.length,
          totalAssertions,
          totalPassed,
          totalFailed,
          totalDuration,
          status: totalFailed === 0 && totalAssertions > 0 ? "PASSED" : "FAILED",
          results,
          failures: failureDetails
        },
        null,
        2
      )
    );
    process.exit(totalFailed === 0 && totalAssertions > 0 ? 0 : 1);
  }

  // Terminal Formatted Output
  console.log("");
  console.log("========================================================================================================");
  console.log("                 CONSORTIUM '27 WEB PLATFORM — AUTOMATED OPAQUE-BOX E2E TEST SUITE                      ");
  console.log("========================================================================================================");
  console.log(` Active Tiers: [${selectedTiers.join(", ")}]  |  Total Suites: ${filteredSuites.length}  |  Requirement Target: ≥368 assertions`);
  console.log("--------------------------------------------------------------------------------------------------------");

  const pad = (str, len, align = "left") => {
    const s = String(str);
    if (s.length >= len) return s.substring(0, len);
    const spaces = " ".repeat(len - s.length);
    return align === "right" ? spaces + s : s + spaces;
  };

  // Table Header
  console.log(
    `| ${pad("Tier", 6)} | ${pad("Feature / Test Suite", 50)} | ${pad("Asserts", 8, "right")} | ${pad("Pass", 6, "right")} | ${pad("Fail", 6, "right")} | ${pad("Duration", 10, "right")} |`
  );
  console.log("|--------|----------------------------------------------------|----------|--------|--------|------------|");

  for (const r of results) {
    const tierLabel = `Tier ${r.tier}`;
    const suiteName = r.name;
    const durStr = `${r.duration}ms`;
    const failMark = r.failed > 0 ? `\x1b[31m${pad(r.failed, 6, "right")}\x1b[0m` : pad(0, 6, "right");
    const passMark = r.failed === 0 ? `\x1b[32m${pad(r.passed, 6, "right")}\x1b[0m` : pad(r.passed, 6, "right");

    console.log(
      `| ${pad(tierLabel, 6)} | ${pad(suiteName, 50)} | ${pad(r.assertions, 8, "right")} | ${passMark} | ${failMark} | ${pad(durStr, 10, "right")} |`
    );
  }

  console.log("========================================================================================================");

  // Failure details if any
  if (failureDetails.length > 0) {
    console.log("");
    console.log("❌ FAILURE DIAGNOSTICS:");
    for (const f of failureDetails) {
      console.log(`  - [Tier ${f.tier}] ${f.suiteName} > ${f.testName}`);
      console.log(`    Message: ${f.message}`);
      if (f.expected !== undefined) console.log(`    Expected: ${JSON.stringify(f.expected)}`);
      if (f.actual !== undefined) console.log(`    Actual:   ${JSON.stringify(f.actual)}`);
    }
    console.log("");
  }

  // Summary Metrics
  const tierCounts = {};
  for (const r of results) {
    if (!tierCounts[r.tier]) tierCounts[r.tier] = { suites: 0, asserts: 0, pass: 0, fail: 0 };
    tierCounts[r.tier].suites++;
    tierCounts[r.tier].asserts += r.assertions;
    tierCounts[r.tier].pass += r.passed;
    tierCounts[r.tier].fail += r.failed;
  }

  console.log("");
  console.log("📊 TIER BREAKDOWN SUMMARY:");
  for (const [tier, c] of Object.entries(tierCounts)) {
    console.log(`   • Tier ${tier}: ${pad(c.suites, 2, "right")} suites  |  ${pad(c.asserts, 3, "right")} assertions  |  Pass: ${c.pass}  |  Fail: ${c.fail}`);
  }

  console.log("");
  console.log("--------------------------------------------------------------------------------------------------------");
  console.log(` TOTAL ASSERTIONS : ${totalAssertions} (Requirement Threshold: ≥368)`);
  console.log(` PASSED           : ${totalPassed}`);
  console.log(` FAILED           : ${totalFailed}`);
  console.log(` TOTAL DURATION   : ${totalDuration}ms`);
  const isOverallPass = totalFailed === 0 && totalAssertions > 0;
  console.log(` OVERALL VERDICT  : ${isOverallPass ? "✅ PASSED (100% CLEAN EXECUTION)" : "❌ FAILED"}`);
  console.log("========================================================================================================");
  console.log("");

  process.exit(isOverallPass ? 0 : 1);
}

main().catch((err) => {
  console.error("FATAL: Test runner crashed with unhandled rejection:", err);
  process.exit(1);
});
