import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isGoodTicket, makeTicket, SESSION_DAYS } from "./session";

const COOKIE = "owner";

// The owner logs in with the address that receives the booking emails.
// To use another one, add OWNER_EMAIL to the settings.
export function ownerEmail() {
  const email = process.env.OWNER_EMAIL || process.env.BOOKING_EMAIL_TO || "";
  return email.trim().toLowerCase();
}

function secret() {
  return process.env.SUPABASE_SECRET_KEY ?? "";
}

export async function isOwner() {
  // Check at the moment of the visit, never ahead of time
  await connection();
  const ticket = (await cookies()).get(COOKIE)?.value;
  return isGoodTicket(ticket, ownerEmail(), secret());
}

// Every owner page and every owner action starts with this line of defence
export async function requireOwner() {
  if (!(await isOwner())) redirect("/owner/login");
}

export async function startSession() {
  (await cookies()).set(COOKIE, makeTicket(ownerEmail(), secret()), {
    // Code in the browser cannot read it, and other websites cannot use it
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}
