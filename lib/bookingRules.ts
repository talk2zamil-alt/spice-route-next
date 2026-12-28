import { openingHours } from "../data/restaurant";

// The rules for a possible booking, kept in one place.
// The form's backend and the AI assistant can both use them.

// Today's date and time at the restaurant, for example "2026-12-28" and "15:40"
export function restaurantNow() {
  const now = new Date();
  return {
    date: now.toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" }),
    time: now.toLocaleTimeString("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

// The day of the week for a date, for example "Friday"
export function weekday(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    timeZone: "UTC",
  });
}

// Gives the reason why a date or time is not possible, or null if it is fine.
// Tests can send their own "now", so they give the same result every day.
export function findProblem(date: string, time: string, now = restaurantNow()) {
  const realDate =
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(Date.parse(date)) &&
    new Date(date).toISOString().startsWith(date);
  if (!realDate) return "This is not a real date.";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return "This is not a real time.";

  if (date < now.date || (date === now.date && time <= now.time)) {
    return "This date or time has already passed.";
  }

  const isWeekend = ["Saturday", "Sunday"].includes(weekday(date));
  const hours = isWeekend ? openingHours[1] : openingHours[0];
  const [opens, closes] = hours.time.split(" to ");
  if (time < opens || time >= closes) {
    return `We are closed then. We are open ${hours.time} on ${hours.days}.`;
  }
  return null;
}
