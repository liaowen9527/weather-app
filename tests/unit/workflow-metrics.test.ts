import { describe, expect, it } from "vitest";

import {
  calculateImprovementPercent,
  createBenchmarkSummary,
  meetsImprovementTarget,
  measureCompletionTime
} from "../../app/services/workflow-metrics.server";

describe("workflow metrics", () => {
  it("measures completion duration", () => {
    expect(measureCompletionTime(1_000, 6_000)).toBe(5_000);
  });

  it("calculates improvement percentages", () => {
    expect(calculateImprovementPercent(100_000, 75_000)).toBe(25);
    expect(meetsImprovementTarget(100_000, 75_000)).toBe(true);
  });

  it("creates a benchmark summary", () => {
    expect(createBenchmarkSummary(90_000, 60_000)).toEqual({
      baselineDurationMs: 90_000,
      currentDurationMs: 60_000,
      improvementPercent: 33.33333333333333,
      targetMet: true
    });
  });
});
