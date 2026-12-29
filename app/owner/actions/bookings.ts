"use server";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { Result } from "../../../components/owner/OwnerForm";
import { isRealDate, isRealTime, restaurantNow } from "../../../lib/bookingRules";
import { guestOptions, type Status } from "../../../lib/bookings";
import { database } from "../../../lib/database";
import { endSession, requireOwner } from "../../../lib/owner";
import { showOnWebsite } from "../../../lib/showOnWebsite";

// Everybody on the internet can try to call these functions,
// so each one checks the login first.

const statuses: Status[] = ["New", "Confirmed", "Arrived", "No-show", "Cancelled"];

export async function logOut() {
  await endSession();
  redirect("/owner/login");
}

export async function setStatus(id: string, status: Status) {
  await requireOwner();
  if (!statuses.includes(status)) throw new Error("Unknown status");
  const { error } = await database()
    .from("bookings")
    .update({ status })
    .eq("id", id);
  if (error) throw new Error("Could not change the booking");
  refresh();
}

export async function deleteBooking(id: string) {
  await requireOwner();
  const { error } = await database().from("bookings").delete().eq("id", id);
  if (error) throw new Error("Could not delete the booking");
  redirect("/owner/bookings");
}

export async function addBooking(form: FormData): Promise<Result> {
  await requireOwner();
  const text = (name: string) => String(form.get(name) ?? "").trim();
  const no = (message: string) => ({ ok: false, message });

  const name = text("name");
  const phone = text("phone").replace(/\D/g, "");
  const date = text("date");
  const time = text("time");
  const guests = text("guests");
  const notes = text("notes");

  if (name.length < 2 || name.length > 80) return no("Please enter the name.");
  if (phone.length < 10 || phone.length > 14) return no("Please enter a valid phone number.");
  // The owner may book outside the opening hours, but not in the past
  if (!isRealDate(date) || date < restaurantNow().date) return no("Please choose today or a later date.");
  if (!isRealTime(time)) return no("Please choose a time.");
  if (!guestOptions.includes(guests)) return no("Please choose the number of guests.");
  if (notes.length > 200) return no("Please keep the note under 200 characters.");

  const { error } = await database().from("bookings").insert({
    name,
    phone,
    booking_date: date,
    booking_time: time,
    guests,
    notes: notes || null,
    status: "Confirmed",
    source: "Phone",
  });
  if (error) {
    console.error("Could not add a phone booking:", error.code);
    return no("Not saved. Please try again.");
  }
  redirect("/owner/bookings");
}

export async function setOnlineBooking(on: boolean) {
  await requireOwner();
  const { error } = await database()
    .from("site_content")
    .upsert({ key: "paused", value: !on, updated_at: new Date().toISOString() });
  if (error) throw new Error("Could not change online booking");
  showOnWebsite();
}
