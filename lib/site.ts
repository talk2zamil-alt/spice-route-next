import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { defaultSite, type Site } from "../data/restaurant";
import { restaurantNow } from "./bookingRules";
import { database } from "./database";

// Read everything the owner can change. Gives an error if the database does not answer.
export async function fetchSite(): Promise<Site> {
  const db = database();
  const [dishes, content] = await Promise.all([
    db
      .from("dishes")
      .select("id, name, description, price, category, photo, sold_out_on")
      .eq("visible", true)
      .order("position")
      .order("id"),
    db.from("site_content").select("key, value"),
  ]);
  if (dishes.error) throw new Error(dishes.error.message);
  if (content.error) throw new Error(content.error.message);

  const today = restaurantNow().date;
  const saved = Object.fromEntries(
    content.data.map((row) => [row.key, row.value]),
  );

  return {
    dishes: dishes.data.map(({ sold_out_on, ...dish }) => ({
      ...dish,
      // "Sold out today" ends by itself when the day is over
      soldOut: sold_out_on === today,
    })),
    schedule: {
      hours: saved.hours ?? defaultSite.schedule.hours,
      closedDays: saved.closed_days ?? [],
      paused: saved.paused ?? false,
    },
    words: { ...defaultSite.words, ...saved.words },
  };
}

// The same facts for the public page. They are remembered, so the page stays fast.
// When the owner saves something, updateTag("site") makes the page read them again.
export async function getSite(): Promise<Site> {
  "use cache";
  cacheTag("site");
  try {
    const site = await fetchSite();
    cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
    // The reasons for closed days are only for the owner, so they stay here
    const closedDays = site.schedule.closedDays.map(({ date }) => ({
      date,
      reason: "",
    }));
    return { ...site, schedule: { ...site.schedule, closedDays } };
  } catch (error) {
    console.error(
      "Showing the starting menu, because the database did not answer:",
      error instanceof Error ? error.message : "unknown reason",
    );
    // Try again after a minute
    cacheLife({ stale: 30, revalidate: 60, expire: 600 });
    return defaultSite;
  }
}
