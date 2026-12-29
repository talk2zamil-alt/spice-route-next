import Link from "next/link";
import type { Booking } from "../../lib/bookings";

export default function BookingRow({ booking }: { booking: Booking }) {
  return (
    <Link href={`/owner/bookings/${booking.id}`} className="bk" prefetch={false}>
      <time>{booking.time}</time>
      <span>
        <b>{booking.name}</b>
        <small>
          {booking.guests} {booking.guests === "1" ? "guest" : "guests"}
          {booking.notes && `, ${booking.notes}`}
        </small>
      </span>
      <StatusLabel status={booking.status} />
    </Link>
  );
}

export function StatusLabel({ status }: { status: Booking["status"] }) {
  return <span className={`st ${status}`}>{status}</span>;
}
