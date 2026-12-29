import "server-only";
import { restaurantNow } from "./bookingRules";
import { database } from "./database";

export type Status = "New" | "Confirmed" | "Arrived" | "No-show" | "Cancelled";

export type Booking = {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string | null;
  status: Status;
  source: string;
};

export const guestOptions = ["1", "2", "3", "4", "5", "6", "7 or more"];

const columns =
  "id, name, phone, booking_date, booking_time, guests, notes, status, source";

type Row = Omit<Booking, "id" | "date" | "time"> & {
  id: number | string;
  booking_date: string;
  booking_time: string;
};

function toBooking({ id, booking_date, booking_time, ...rest }: Row): Booking {
  return {
    ...rest,
    id: String(id),
    date: booking_date,
    time: booking_time.slice(0, 5),
  };
}

// "7 or more" counts as 7
export function countGuests(bookings: Booking[]) {
  return bookings
    .filter(isComing)
    .reduce((sum, booking) => sum + parseInt(booking.guests, 10), 0);
}

export function isComing(booking: Booking) {
  return booking.status !== "Cancelled" && booking.status !== "No-show";
}

// Today and later, earliest first
export async function comingBookings(): Promise<Booking[]> {
  const { data, error } = await database()
    .from("bookings")
    .select(columns)
    .gte("booking_date", restaurantNow().date)
    .order("booking_date")
    .order("booking_time")
    .limit(500)
    .overrideTypes<Row[], { merge: false }>();
  if (error) throw new Error(error.message);
  return data.map(toBooking);
}

// Before today, newest first
export async function pastBookings(): Promise<Booking[]> {
  const { data, error } = await database()
    .from("bookings")
    .select(columns)
    .lt("booking_date", restaurantNow().date)
    .order("booking_date", { ascending: false })
    .order("booking_time", { ascending: false })
    .limit(500)
    .overrideTypes<Row[], { merge: false }>();
  if (error) throw new Error(error.message);
  return data.map(toBooking);
}

export async function oneBooking(id: string): Promise<Booking | null> {
  // An id is a number or a long code. Anything else cannot exist.
  if (!/^[0-9a-f-]{1,36}$/i.test(id)) return null;
  const { data, error } = await database()
    .from("bookings")
    .select(columns)
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<Row, { merge: false }>();
  if (error) throw new Error(error.message);
  return data && toBooking(data);
}

export async function countWaiting() {
  const { count, error } = await database()
    .from("bookings")
    .select("id", { count: "exact", head: true })
    .eq("status", "New")
    .gte("booking_date", restaurantNow().date);
  if (error) throw new Error("Could not count the bookings");
  return count ?? 0;
}
