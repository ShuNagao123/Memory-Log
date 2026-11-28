import { Attempt, Discipline } from "./model";

export const mlRules: Partial<Record<Discipline, { referenceSeconds: number | null; referenceAmount: number; amountShare: number }>> = {
  images: { referenceSeconds: 7.38, referenceAmount: 30, amountShare: .2 },
  cards: { referenceSeconds: 15.26, referenceAmount: 52, amountShare: .7 },
  international_names: { referenceSeconds: null, referenceAmount: 30, amountShare: 1 },
  names: { referenceSeconds: 20, referenceAmount: 30, amountShare: .85 },
  numbers: { referenceSeconds: 11.26, referenceAmount: 80, amountShare: .4 },
  words: { referenceSeconds: 20.47, referenceAmount: 50, amountShare: .9 }
};

export const iam2026Standards: Partial<Record<Discipline, number>> = {
  names_faces: 210, binary: 6171, hour_numbers: 3234, images: 679,
  speed_numbers: 649, dates: 142, hour_cards: 1852, words: 312
};

export function classicalPoints(discipline: Discipline, rawScore: number, durationMs: number | null): number {
  if (!Number.isFinite(rawScore) || rawScore < 0) return 0;
  if (discipline === "spoken_numbers") return 47.3 * Math.sqrt(rawScore);
  if (discipline === "speed_cards") {
    if (rawScore < 52) return rawScore / 52 * 95.19;
    const seconds = (durationMs ?? 0) / 1000;
    return seconds > 0 ? 6862 / Math.pow(seconds, .75) : 0;
  }
  const standard = iam2026Standards[discipline];
  return standard ? rawScore / standard * 1000 : 0;
}

export function compareMlAttempts(a: Attempt, b: Attempt): number {
  if (a.recalled !== b.recalled) return b.recalled - a.recalled;
  const at = a.durationMs ?? Number.POSITIVE_INFINITY;
  const bt = b.durationMs ?? Number.POSITIVE_INFINITY;
  return at - bt;
}

/** Internal chart normalization only. Never expose this value as user-facing points. */
export function chartValue(attempt: Attempt): number {
  const rule = mlRules[attempt.discipline];
  if (!rule) return 0;
  const amount = Math.min(1, attempt.recalled / rule.referenceAmount);
  if (rule.referenceSeconds === null || rule.amountShare === 1) return amount * 100;
  const seconds = (attempt.durationMs ?? Number.POSITIVE_INFINITY) / 1000;
  const speed = seconds > 0 ? Math.min(1, rule.referenceSeconds / seconds) : 0;
  return (amount * rule.amountShare + speed * (1 - rule.amountShare)) * 100;
}

export function bestAttempt(attempts: Attempt[]): Attempt | undefined {
  return [...attempts].sort(compareMlAttempts)[0];
}

export function recentAverage(attempts: Attempt[], count: number): number {
  const recent = [...attempts].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, count);
  return recent.length ? recent.reduce((sum, item) => sum + chartValue(item), 0) / recent.length : 0;
}

export function averageRecalled(attempts: Attempt[], count: number): number | null {
  const recent = [...attempts].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, count);
  return recent.length ? recent.reduce((sum, item) => sum + item.recalled, 0) / recent.length : null;
}

export function averageDuration(attempts: Attempt[], count: number): number | null {
  const durations = [...attempts].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, count)
    .map(item => item.durationMs).filter((value): value is number => value !== null);
  return durations.length ? durations.reduce((sum, value) => sum + value, 0) / durations.length : null;
}
