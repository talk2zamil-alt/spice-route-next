import { expect, test } from "vitest";
import { isGoodTicket, makeTicket } from "./session";

const email = "owner@example.com";
const secret = "only-for-this-test";
const day = 24 * 60 * 60 * 1000;
const now = Date.parse("2026-12-29T12:00:00Z");
const ticket = makeTicket(email, secret, now);

test("accepts a fresh ticket", () => {
  expect(isGoodTicket(ticket, email, secret, now + day)).toBe(true);
});

test("refuses a ticket after 7 days", () => {
  expect(isGoodTicket(ticket, email, secret, now + 8 * day)).toBe(false);
});

test("refuses a missing, changed or home-made ticket", () => {
  expect(isGoodTicket(undefined, email, secret, now)).toBe(false);
  expect(isGoodTicket(`x${ticket}`, email, secret, now)).toBe(false);
  expect(isGoodTicket(makeTicket(email, "a guess", now), email, secret, now)).toBe(false);
});

test("refuses a ticket of another person", () => {
  expect(isGoodTicket(ticket, "somebody@example.com", secret, now)).toBe(false);
});
