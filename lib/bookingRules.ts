import type { DayHours, Schedule } from "../data/restaurant";

// The rules for a possible booking, kept in one place.
// The form's backend and the AI assistant both use them.

export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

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

// For example "Thursday 31 December"
export function niceDate(date: string) {
  return new Date(`${date}T12:00:00Z`)
    .toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    })
    .replace(",", "");
}

// The date some days later, for example addDays("2026-12-31", 1) is "2027-01-01"
export function addDays(date: string, count: number) {
  const day = new Date(`${date}T12:00:00Z`);
  day.setUTCDate(day.getUTCDate() + count);
  return day.toISOString().slice(0, 10);
}

export function isRealDate(date: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(Date.parse(date)) &&
    new Date(date).toISOString().startsWith(date)
  );
}

export function isRealTime(time: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

function hoursText(day: DayHours) {
  return day.open ? `${day.from} to ${day.to}` : "Closed";
}

// The week in as few lines as possible, for example "Monday to Friday, 12:00 to 22:00"
export function hourRows(hours: DayHours[]) {
  const rows: { first: number; last: number; time: string }[] = [];
  hours.forEach((day, i) => {
    const time = hoursText(day);
    const previous = rows.at(-1);
    if (previous?.time === time) previous.last = i;
    else rows.push({ first: i, last: i, time });
  });
  return rows.map(({ first, last, time }) => ({
    days:
      first === last
        ? days[first]
        : `${days[first]} ${last === first + 1 ? "and" : "to"} ${days[last]}`,
    time,
  }));
}

// Gives the reason why a date or time is not possible, or null if it is fine.
// Tests can send their own "now", so they give the same result every day.
export function findProblem(
  date: string,
  time: string,
  schedule: Schedule,
  now = restaurantNow(),
) {
  if (schedule.paused) return "We are not taking online bookings right now.";
  if (!isRealDate(date)) return "This is not a real date.";
  if (!isRealTime(time)) return "This is not a real time.";

  if (date < now.date || (date === now.date && time <= now.time)) {
    return "This date or time has already passed.";
  }

  if (schedule.closedDays.some((day) => day.date === date)) {
    return `We are closed on ${niceDate(date)}.`;
  }

  const day = weekday(date);
  const hours = schedule.hours[days.indexOf(day)];
  if (!hours.open) return `We are closed on ${day}s.`;
  if (time < hours.from || time >= hours.to) {
    return `We are closed then. On ${day}s we are open ${hoursText(hours)}.`;
  }
  return null;
}
