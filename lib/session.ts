import { createHmac, timingSafeEqual } from "node:crypto";

// The owner's login ticket. It is a cookie that says until when the login counts,
// with a signature that only our server can make. Changing one letter breaks it.

export const SESSION_DAYS = 7;

function sign(text: string, secret: string) {
  return createHmac("sha256", `owner-session:${secret}`)
    .update(text)
    .digest("base64url");
}

export function makeTicket(email: string, secret: string, now = Date.now()) {
  const ends = now + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const text = Buffer.from(JSON.stringify({ email, ends })).toString("base64url");
  return `${text}.${sign(text, secret)}`;
}

export function isGoodTicket(
  ticket: string | undefined,
  email: string,
  secret: string,
  now = Date.now(),
) {
  const [text, signature] = (ticket ?? "").split(".");
  if (!text || !signature || !email || !secret) return false;

  const expected = Buffer.from(sign(text, secret));
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return false;
  }

  const content = JSON.parse(Buffer.from(text, "base64url").toString());
  return content.email === email && content.ends > now;
}
