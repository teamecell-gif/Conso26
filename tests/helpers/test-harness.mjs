/**
 * Test Harness & Assertion Library
 * Provides rich assertions, suite registration, execution lifecycle, and metrics tracking.
 */
import assert from "node:assert/strict";

class TestContext {
  constructor(name) {
    this.name = name;
    this.assertions = 0;
    this.passed = 0;
    this.failed = 0;
    this.errors = [];
    this.startTime = Date.now();
    this.duration = 0;
  }

  recordPass() {
    this.assertions++;
    this.passed++;
  }

  recordFail(err, message) {
    this.assertions++;
    this.failed++;
    this.errors.push({
      message: message || err.message,
      stack: err.stack,
      actual: err.actual,
      expected: err.expected,
      operator: err.operator
    });
  }

  assert(condition, message) {
    try {
      assert.ok(condition, message);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertEqual(actual, expected, message) {
    try {
      assert.strictEqual(actual, expected, message);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertNotEqual(actual, unexpected, message) {
    try {
      assert.notStrictEqual(actual, unexpected, message);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertDeepEqual(actual, expected, message) {
    try {
      assert.deepStrictEqual(actual, expected, message);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertTrue(value, message) {
    try {
      assert.strictEqual(value, true, message || `Expected true, got ${value}`);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertFalse(value, message) {
    try {
      assert.strictEqual(value, false, message || `Expected false, got ${value}`);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertMatch(actual, regex, message) {
    try {
      assert.match(String(actual), regex, message);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertNotMatch(actual, regex, message) {
    try {
      assert.doesNotMatch(String(actual), regex, message);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertContains(actual, needle, message) {
    try {
      const contains = Array.isArray(actual)
        ? actual.includes(needle)
        : String(actual).includes(String(needle));
      assert.ok(
        contains,
        message || `Expected ${JSON.stringify(actual)} to contain ${JSON.stringify(needle)}`
      );
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertNotContains(actual, needle, message) {
    try {
      const contains = Array.isArray(actual)
        ? actual.includes(needle)
        : String(actual).includes(String(needle));
      assert.ok(
        !contains,
        message || `Expected ${JSON.stringify(actual)} NOT to contain ${JSON.stringify(needle)}`
      );
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertGreaterThanOrEqual(actual, min, message) {
    try {
      assert.ok(
        actual >= min,
        message || `Expected ${actual} >= ${min}`
      );
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertLessThanOrEqual(actual, max, message) {
    try {
      assert.ok(
        actual <= max,
        message || `Expected ${actual} <= ${max}`
      );
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertInRange(actual, min, max, message) {
    try {
      assert.ok(
        actual >= min && actual <= max,
        message || `Expected ${actual} to be within [${min}, ${max}]`
      );
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }

  assertThrows(fn, expectedErr, message) {
    try {
      assert.throws(fn, expectedErr, message);
      this.recordPass();
    } catch (err) {
      this.recordFail(err, message);
      throw err;
    }
  }
}

export class TestSuite {
  constructor(name, metadata = {}) {
    this.name = name;
    this.metadata = metadata;
    this.tests = [];
    this.beforeHooks = [];
    this.afterHooks = [];
  }

  before(fn) {
    this.beforeHooks.push(fn);
  }

  after(fn) {
    this.afterHooks.push(fn);
  }

  test(testName, fn) {
    this.tests.push({ name: testName, fn });
  }

  it(testName, fn) {
    this.test(testName, fn);
  }

  async run() {
    const suiteResult = {
      name: this.name,
      metadata: this.metadata,
      tier: this.metadata.tier || 1,
      featureId: this.metadata.featureId || "F00",
      totalTests: this.tests.length,
      assertions: 0,
      passed: 0,
      failed: 0,
      duration: 0,
      errors: [],
      testResults: []
    };

    const startTime = Date.now();

    for (const hook of this.beforeHooks) {
      await hook();
    }

    for (const t of this.tests) {
      const ctx = new TestContext(t.name);
      try {
        await t.fn(ctx);
        ctx.duration = Date.now() - ctx.startTime;
        suiteResult.assertions += ctx.assertions;
        suiteResult.passed += ctx.passed;
        suiteResult.testResults.push({
          name: t.name,
          status: "PASSED",
          assertions: ctx.assertions,
          duration: ctx.duration
        });
      } catch (err) {
        ctx.duration = Date.now() - ctx.startTime;
        suiteResult.assertions += ctx.assertions;
        suiteResult.failed += (ctx.failed || 1);
        const errDetails = {
          testName: t.name,
          message: err.message,
          stack: err.stack,
          expected: err.expected,
          actual: err.actual
        };
        suiteResult.errors.push(errDetails);
        suiteResult.testResults.push({
          name: t.name,
          status: "FAILED",
          assertions: ctx.assertions,
          duration: ctx.duration,
          error: errDetails
        });
      }
    }

    for (const hook of this.afterHooks) {
      try {
        await hook();
      } catch (err) {
        suiteResult.failed++;
        suiteResult.errors.push({
          testName: "afterHook",
          message: err.message,
          stack: err.stack
        });
      }
    }

    suiteResult.duration = Date.now() - startTime;
    return suiteResult;
  }
}

export function createSuite(name, metadata = {}) {
  return new TestSuite(name, metadata);
}
