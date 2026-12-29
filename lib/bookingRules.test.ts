import { expect, test } from "vitest";
import { defaultSite } from "../data/restaurant";
import { addDays, findProblem, hourRows } from "./bookingRules";

// In these tests, it is always Monday 28 December 2026 at 15:00
const now = { date: "2026-12-28", time: "15:00" };
const schedule = defaultSite.schedule;

test("accepts Friday at 19:00", () => {
  expect(findProblem("2027-01-01", "19:00", schedule, now)).toBe(null);
});

test("refuses Wednesday at 10:30, because we open at 12:00", () => {
  expect(findProblem("2026-12-30", "10:30", schedule, now)).toContain("closed");
});

test("accepts Saturday at 10:30, because weekends start at 10:00", () => {
  expect(findProblem("2027-01-02", "10:30", schedule, now)).toBe(null);
});

test("accepts opening time, but refuses closing time", () => {
  expect(findProblem("2026-12-30", "12:00", schedule, now)).toBe(null);
  expect(findProblem("2026-12-30", "22:00", schedule, now)).toContain("closed");
});

test("refuses yesterday, and a time that has passed today", () => {
  expect(findProblem("2026-12-27", "19:00", schedule, now)).toContain("passed");
  expect(findProblem("2026-12-28", "14:00", schedule, now)).toContain("passed");
});

test("refuses 30 February", () => {
  expect(findProblem("2027-02-30", "19:00", schedule, now)).toContain("real date");
});

test("refuses a day that the owner has closed", () => {
  const closed = {
    ...schedule,
    closedDays: [{ date: "2027-01-01", reason: "Holiday" }],
  };
  expect(findProblem("2027-01-01", "19:00", closed, now)).toContain("Friday 1 January");
  // The reason is private
  expect(findProblem("2027-01-01", "19:00", closed, now)).not.toContain("Holiday");
});

test("refuses a weekday that is switched off", () => {
  const hours = schedule.hours.map((day, i) => (i === 0 ? { ...day, open: false } : day));
  expect(findProblem("2027-01-04", "19:00", { ...schedule, hours }, now)).toContain(
    "closed on Mondays",
  );
});

test("refuses everything while online booking is paused", () => {
  expect(findProblem("2027-01-01", "19:00", { ...schedule, paused: true }, now)).toContain(
    "not taking online bookings",
  );
});

test("writes the opening hours in as few lines as possible", () => {
  expect(hourRows(schedule.hours)).toEqual([
    { days: "Monday to Friday", time: "12:00 to 22:00" },
    { days: "Saturday and Sunday", time: "10:00 to 23:00" },
  ]);
});

test("adds days over the new year", () => {
  expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
});
