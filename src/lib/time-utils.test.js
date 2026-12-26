import { describe, test, expect } from "bun:test";
import { calculateAverageSession, setSessionAverageExclusion } from "./time-utils";

const sessions = [
  { id: "a", duration: 60000, startTime: 1, endTime: 60001, completedAt: 60001 },
  { id: "b", duration: 180000, startTime: 2, endTime: 180002, completedAt: 180002 },
];
const chronometer = {
  id: "timer", name: "Test", startTime: 100, elapsedTime: 5000, isRunning: true, order: 0,
  stats: { sessions, totalTime: 240000, sessionCount: 2, lastUsed: 180002, createdAt: 1 },
};

describe("sessions excluded only from average", () => {
  test("old sessions are all included by default", () => {
    expect(calculateAverageSession(sessions)).toBe(120000);
  });
  test("excludes both duration and count from the average", () => {
    expect(calculateAverageSession(setSessionAverageExclusion(chronometer, "b", true).stats.sessions)).toBe(60000);
  });
  test("re-includes a previously excluded session", () => {
    const excluded = setSessionAverageExclusion(chronometer, "b", true);
    expect(calculateAverageSession(setSessionAverageExclusion(excluded, "b", false).stats.sessions)).toBe(120000);
  });
  test("returns zero for no sessions", () => expect(calculateAverageSession([])).toBe(0));
  test("returns zero without division by zero when all are excluded", () => {
    expect(calculateAverageSession(sessions.map(s => ({ ...s, excludedFromAverage: true })))).toBe(0);
  });
  test("preserves all other statistics, session data, and running timer state", () => {
    const updated = setSessionAverageExclusion(chronometer, "b", true);
    expect(updated).toEqual({ ...chronometer, stats: { ...chronometer.stats, sessions: [sessions[0], { ...sessions[1], excludedFromAverage: true }] } });
    expect(chronometer.stats.sessions[1].excludedFromAverage).toBeUndefined();
    expect(Math.max(...updated.stats.sessions.map(s => s.duration))).toBe(180000);
    expect(Math.min(...updated.stats.sessions.map(s => s.duration))).toBe(60000);
  });
});