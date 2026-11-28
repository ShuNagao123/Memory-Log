import { describe, expect, it } from "vitest";
import { Attempt } from "./model";
import { averageDuration, averageRecalled, bestAttempt, chartValue, classicalPoints, compareMlAttempts } from "./scoring";

const make = (recalled: number, durationMs: number, discipline: Attempt["discipline"] = "cards"): Attempt => ({
  id: crypto.randomUUID(), format: "memory_league", discipline, recalled, durationMs,
  attemptedAt: "2026-11-28", note: "", scoringVersion: "ml-user-v1", createdAt: new Date().toISOString()
});

describe("IAM championship conversion", () => {
  it("awards 1000 at each linear standard", () => expect(classicalPoints("speed_numbers",649,null)).toBeCloseTo(1000));
  it("uses the Spoken Numbers square-root rule", () => expect(classicalPoints("spoken_numbers",100,null)).toBeCloseTo(473));
  it("uses the full-deck Speed Cards time rule", () => expect(classicalPoints("speed_cards",52,60000)).toBeCloseTo(318.3,1));
  it("uses partial-deck Speed Cards conversion", () => expect(classicalPoints("speed_cards",26,60000)).toBeCloseTo(47.595));
});

describe("Memory League ranking", () => {
  it("prioritizes recalled amount over time", () => expect(bestAttempt([make(51, 10000), make(52, 30000)])?.recalled).toBe(52));
  it("uses shorter time when amount ties", () => expect(compareMlAttempts(make(52, 15000), make(52, 16000))).toBeLessThan(0));
  it("uses amount only for International Names", () => expect(chartValue(make(15, 999999, "international_names"))).toBe(50));
  it("caps chart normalization at 100", () => expect(chartValue(make(60, 1000, "images"))).toBe(100));
  it("calculates recent raw averages without exposing internal points", () => {
    expect(averageRecalled([make(40, 20000), make(52, 16000)], 5)).toBe(46);
    expect(averageDuration([make(40, 20000), make(52, 16000)], 5)).toBe(18000);
  });
});
