export function measureCompletionTime(startedAt: number, completedAt: number) {
  return Math.max(0, completedAt - startedAt);
}

export function calculateImprovementPercent(previousDurationMs: number, currentDurationMs: number) {
  if (previousDurationMs <= 0) {
    return 0;
  }

  return ((previousDurationMs - currentDurationMs) / previousDurationMs) * 100;
}

export function meetsImprovementTarget(
  previousDurationMs: number,
  currentDurationMs: number,
  targetPercent = 20
) {
  return calculateImprovementPercent(previousDurationMs, currentDurationMs) >= targetPercent;
}

export function createBenchmarkSummary(previousDurationMs: number, currentDurationMs: number) {
  return {
    baselineDurationMs: previousDurationMs,
    currentDurationMs,
    improvementPercent: calculateImprovementPercent(previousDurationMs, currentDurationMs),
    targetMet: meetsImprovementTarget(previousDurationMs, currentDurationMs)
  };
}