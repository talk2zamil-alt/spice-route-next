import Link from "next/link";
import BookingRow from "../../../../components/owner/BookingRow";
import { addDays, niceDate, restaurantNow } from "../../../../lib/bookingRules";
import { comingBookings, countGuests, pastBookings } from "../../../../lib/bookings";
import { requireOwner } from "../../../../lib/owner";

const tabs = { coming: "Coming up", past: "Past", cancelled: "Cancelled" };

// Always show the newest facts, so wait for the server
export const instant = false;

export default async function Bookings({
  searchParams,
}: PageProps<"/owner/bookings">) {
  await requireOwner();
  const params = await searchParams;
  const tab = String(params.tab ?? "coming");
  const find = String(params.find ?? "").trim();

  const all =
    tab === "past"
      ? await pastBookings()
      : tab === "cancelled"
        ? [...(await comingBookings()), ...(await pastBookings())]
        : await comingBookings();

  const digits = find.replace(/\D/g, "");
  const list = all.filter(
    (booking) =>
      (booking.status === "Cancelled") === (tab === "cancelled") &&
      (find === "" ||
        booking.name.toLowerCase().includes(find.toLowerCase()) ||
        (digits.length > 2 && booking.phone.includes(digits))),
  );

  const today = restaurantNow().date;
  const dates = [...new Set(list.map((booking) => booking.date))];
  const dayName = (date: string) =>
    date === today
      ? "Today"
      : date === addDays(today, 1)
        ? "Tomorrow"
        : niceDate(date);

  return (
    <>
      <div className="top">
        <h1>Bookings</h1>
        <Link href="/owner/bookings/new" className="btn pri">
          Add a phone booking
        </Link>
      </div>
      <div className="top">
        <div className="row">
          {Object.entries(tabs).map(([key, name]) => (
            <Link
              key={key}
              href={`/owner/bookings?tab=${key}`}
              className="btn"
              aria-current={tab === key ? "true" : undefined}
            >
              {name}
            </Link>
          ))}
        </div>
        <form className="find">
          <input type="hidden" name="tab" value={tab} />
          <input
            key={find}
            name="find"
            type="search"
            defaultValue={find}
            aria-label="Name or phone"
            placeholder="Name or phone"
          />
          <button>Find</button>
        </form>
      </div>

      {list.length === 0 && (
        <p className="mu">
          {find ? `Nothing found for "${find}".` : "No bookings here."}
        </p>
      )}
      {dates.map((date) => {
        const day = list.filter((booking) => booking.date === date);
        return (
          <section key={date}>
            <h2 className="day">
              {dayName(date)}
              {tab !== "cancelled" && <small>{countGuests(day)} guests</small>}
            </h2>
            {day.map((booking) => (
              <BookingRow key={booking.id} booking={booking} />
            ))}
          </section>
        );
      })}
    </>
  );
}
