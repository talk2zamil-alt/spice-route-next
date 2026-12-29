import BookingRow from "../../../components/owner/BookingRow";
import Switch from "../../../components/owner/Switch";
import { addDays, niceDate, restaurantNow, weekday } from "../../../lib/bookingRules";
import { comingBookings, countGuests, isComing } from "../../../lib/bookings";
import { requireOwner } from "../../../lib/owner";
import { fetchSite } from "../../../lib/site";
import { setOnlineBooking } from "../actions/bookings";

// Always show the newest facts, so wait for the server
export const instant = false;

export default async function Today() {
  await requireOwner();
  const [bookings, site] = await Promise.all([comingBookings(), fetchSite()]);

  const today = restaurantNow().date;
  const tables = bookings.filter((b) => b.date === today && isComing(b));
  const waiting = bookings.filter((b) => b.status === "New");
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(today, i);
    return {
      name: i === 0 ? "Today" : weekday(date),
      guests: countGuests(bookings.filter((b) => b.date === date)),
    };
  });
  const most = Math.max(1, ...week.map((day) => day.guests));

  return (
    <>
      <div className="top">
        <div>
          <h1>Today</h1>
          <p className="mu">{niceDate(today)}</p>
        </div>
        <Switch on={!site.schedule.paused} save={setOnlineBooking}>
          Taking online bookings
        </Switch>
      </div>

      <div className="nums">
        <div>
          <b>{countGuests(tables)}</b>guests expected today
        </div>
        <div>
          <b>{tables.length}</b>
          {tables.length === 1 ? "booking" : "bookings"} today
        </div>
        <div>
          <b>{waiting.length}</b>waiting for your answer
        </div>
      </div>

      <div className="cols">
        <div>
          <h2>Waiting for your answer</h2>
          {waiting.length === 0 && (
            <p className="mu">Nothing is waiting. New requests appear here.</p>
          )}
          {waiting.map((booking, i) => (
            <div key={booking.id}>
              {booking.date !== waiting[i - 1]?.date && (
                <p className="mu date">
                  {booking.date === today ? "Today" : niceDate(booking.date)}
                </p>
              )}
              <BookingRow booking={booking} />
            </div>
          ))}

          <h2 className="next">Today&apos;s tables</h2>
          {tables.length === 0 && <p className="mu">No bookings for today yet.</p>}
          {tables.map((booking) => (
            <BookingRow key={booking.id} booking={booking} />
          ))}
        </div>

        <section className="panel">
          <h2>Guests in the next 7 days</h2>
          <ul className="bars">
            {week.map((day) => (
              <li key={day.name}>
                <span>{day.name}</span>
                <i style={{ width: `${(day.guests / most) * 100}%` }} />
                <b>{day.guests}</b>
              </li>
            ))}
          </ul>
          <small className="mu">A booking for &quot;7 or more&quot; counts as 7.</small>
        </section>
      </div>
    </>
  );
}
