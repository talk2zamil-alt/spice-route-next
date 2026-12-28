import { expect, test } from "vitest";
import { findProblem } from "./bookingRules";

// In these tests, it is always Monday 28 December 2026 at 15:00
const now = { date: "2026-12-28", time: "15:00" };

test("accepts Friday at 19:00", () => {
  expect(findProblem("2027-01-01", "19:00", now)).toBe(null);
});

test("refuses Wednesday at 10:30, because we open at 12:00", () => {
  expect(findProblem("2026-12-30", "10:30", now)).toContain("closed");
});

test("accepts Saturday at 10:30, because weekends start at 10:00", () => {
  expect(findProblem("2027-01-02", "10:30", now)).toBe(null);
});

test("accepts opening time, but refuses closing time", () => {
  expect(findProblem("2026-12-30", "12:00", now)).toBe(null);
  expect(findProblem("2026-12-30", "22:00", now)).toContain("closed");
});

test("refuses yesterday, and a time that has passed today", () => {
  expect(findProblem("2026-12-27", "19:00", now)).toContain("passed");
  expect(findProblem("2026-12-28", "14:00", now)).toContain("passed");
});

test("refuses 30 February", () => {
  expect(findProblem("2027-02-30", "19:00", now)).toContain("real date");
});
