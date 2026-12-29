"use server";
import type { Result } from "../../../components/owner/OwnerForm";
import type { ClosedDay, Words } from "../../../data/restaurant";
import { days, isRealDate, isRealTime, restaurantNow } from "../../../lib/bookingRules";
import { database } from "../../../lib/database";
import { requireOwner } from "../../../lib/owner";
import { removePhoto, savePhoto } from "../../../lib/photos";
import { fetchSite } from "../../../lib/site";
import { showOnWebsite } from "../../../lib/showOnWebsite";

const no = (message: string) => ({ ok: false, message });

async function saveContent(key: string, value: unknown) {
  const { error } = await database()
    .from("site_content")
    .upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
  showOnWebsite();
}

export async function saveHours(form: FormData): Promise<Result> {
  await requireOwner();
  const hours = days.map((_, i) => ({
    open: form.get(`open-${i}`) === "on",
    from: String(form.get(`from-${i}`) ?? ""),
    to: String(form.get(`to-${i}`) ?? ""),
  }));
  const wrong = hours.findIndex(
    ({ from, to }) => !isRealTime(from) || !isRealTime(to) || from >= to,
  );
  if (wrong >= 0) {
    return no(`${days[wrong]}: the closing time must be later than the opening time.`);
  }
  await saveContent("hours", hours);
  return { ok: true, message: "Saved. The website shows it now." };
}

export async function addClosedDay(form: FormData): Promise<Result> {
  await requireOwner();
  const today = restaurantNow().date;
  const date = String(form.get("date") ?? "");
  const reason = String(form.get("reason") ?? "").trim().slice(0, 60);
  if (!isRealDate(date) || date < today) return no("Please choose today or a later date.");

  const { schedule } = await fetchSite();
  const list: ClosedDay[] = [
    // Days that are over are cleaned up here
    ...schedule.closedDays.filter((day) => day.date >= today && day.date !== date),
    { date, reason },
  ].sort((a, b) => a.date.localeCompare(b.date));
  await saveContent("closed_days", list);

  // Bookings that were already made do not disappear, so tell the owner
  const { count } = await database()
    .from("bookings")
    .select("id", { count: "exact", head: true })
    .eq("booking_date", date)
    .in("status", ["New", "Confirmed"]);
  return {
    ok: true,
    message: count
      ? `Closed. You still have ${count} ${count === 1 ? "booking" : "bookings"} on that day.`
      : "Closed. Nobody can book that day now.",
  };
}

export async function removeClosedDay(date: string) {
  await requireOwner();
  const { schedule } = await fetchSite();
  await saveContent(
    "closed_days",
    schedule.closedDays.filter((day) => day.date !== date),
  );
}

export async function saveWords(form: FormData): Promise<Result> {
  await requireOwner();
  // Windows writes a new line in its own way. Make them all the same.
  const text = (name: string) =>
    String(form.get(name) ?? "").replace(/\r\n/g, "\n").trim();

  const needed = ["eyebrow", "headline", "lead", "story", "address"];
  if (needed.some((name) => text(name) === "")) {
    return no("Only the WhatsApp number, events and questions can be empty.");
  }
  if ([...form.keys()].some((name) => !name.endsWith("Photo") && text(name).length > 3000)) {
    return no("One of the texts is too long.");
  }
  const whatsapp = text("whatsapp").replace(/\D/g, "");
  if (whatsapp !== "" && (whatsapp.length < 11 || whatsapp.startsWith("0"))) {
    return no("Write the WhatsApp number with the country code, like 234 803...");
  }

  const { words: old } = await fetchSite();
  let heroPhoto: string | null;
  let eventsPhoto: string | null;
  try {
    heroPhoto = await savePhoto(form.get("heroPhoto"));
    eventsPhoto = await savePhoto(form.get("eventsPhoto"));
  } catch (error) {
    console.error("Photo not saved:", error instanceof Error ? error.message : "");
    return no("A photo could not be saved. Please try another one.");
  }

  const removeHero = form.get("heroReset") === "on";

  // Read numbered pairs like title-0 and description-0, and leave out empty ones
  const pairs = <A extends string, B extends string>(a: A, b: B) =>
    [0, 1, 2, 3, 4, 5]
      .map((i) => ({ [a]: text(`${a}-${i}`), [b]: text(`${b}-${i}`) }))
      .filter((pair) => pair[a] !== "" && pair[b] !== "") as Record<A | B, string>[];

  const words: Words = {
    eyebrow: text("eyebrow"),
    headline: text("headline"),
    lead: text("lead"),
    story: text("story"),
    values: text("values").split("\n").map((line) => line.trim()).filter(Boolean),
    events: pairs("title", "description"),
    faqs: pairs("question", "answer"),
    address: text("address"),
    whatsapp,
    heroPhoto: heroPhoto ?? (removeHero ? "" : old.heroPhoto),
    eventsPhoto: eventsPhoto ?? old.eventsPhoto,
  };
  await saveContent("words", words);
  if (heroPhoto || removeHero) await removePhoto(old.heroPhoto);
  if (eventsPhoto) await removePhoto(old.eventsPhoto);
  return { ok: true, message: "Saved. The website shows it now." };
}
