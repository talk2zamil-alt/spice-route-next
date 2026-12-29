import Link from "next/link";
import { notFound } from "next/navigation";
import ActionButton from "../../../../../components/owner/ActionButton";
import { StatusLabel } from "../../../../../components/owner/BookingRow";
import { niceDate } from "../../../../../lib/bookingRules";
import { oneBooking, type Booking, type Status } from "../../../../../lib/bookings";
import { requireOwner } from "../../../../../lib/owner";
import { deleteBooking, setStatus } from "../../../actions/bookings";

// What the owner can do next, for each status. The first one is the main button.
const next: Record<Status, [Status, string][]> = {
  New: [
    ["Confirmed", "Confirm table"],
    ["Cancelled", "Say no"],
  ],
  Confirmed: [
    ["Arrived", "Guests arrived"],
    ["No-show", "Did not come"],
    ["Cancelled", "Cancel booking"],
  ],
  Arrived: [["Confirmed", "Back to confirmed"]],
  "No-show": [["Confirmed", "Back to confirmed"]],
  Cancelled: [["Confirmed", "Confirm after all"]],
};

// WhatsApp needs the country code: 0803... becomes 234803...
function whatsappNumber(phone: string) {
  return phone.length === 11 && phone.startsWith("0")
    ? `234${phone.slice(1)}`
    : phone;
}

function messageFor(booking: Booking) {
  const when = `${niceDate(booking.date)} at ${booking.time}`;
  const text = {
    New: `thank you for your booking request for ${when}. We will confirm your table shortly.`,
    Confirmed: `your table for ${booking.guests} on ${when} is confirmed. See you then!`,
    Arrived: "thank you for coming. We hope to see you again soon!",
    "No-show": `we missed you on ${when}. Would you like to choose another day?`,
    Cancelled: `sorry, we cannot give you a table on ${when}. Would another time work for you?`,
  }[booking.status];
  return `Hello ${booking.name}, ${text}\nSpice Route Kitchen`;
}

// Always show the newest facts, so wait for the server
export const instant = false;

export default async function OneBooking({
  params,
}: PageProps<"/owner/bookings/[id]">) {
  await requireOwner();
  const booking = await oneBooking((await params).id);
  if (!booking) notFound();

  const message = messageFor(booking);
  const link = `https://wa.me/${whatsappNumber(booking.phone)}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <Link href="/owner/bookings" className="btn">
        Back to bookings
      </Link>
      <div className="top under">
        <h1>{booking.name}</h1>
        <StatusLabel status={booking.status} />
      </div>
      <div className="cols">
        <section className="panel">
          <dl className="kv">
            <dt>When</dt>
            <dd>
              {niceDate(booking.date)}, {booking.time}
            </dd>
            <dt>Guests</dt>
            <dd>{booking.guests}</dd>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${booking.phone}`}>{booking.phone}</a>
            </dd>
            <dt>Notes</dt>
            <dd>{booking.notes ?? "None"}</dd>
            <dt>Came from</dt>
            <dd>{booking.source}</dd>
          </dl>
          <div className="row">
            {next[booking.status].map(([status, name], i) => (
              <ActionButton
                key={status}
                className={i === 0 ? "pri" : ""}
                action={setStatus.bind(null, booking.id, status)}
              >
                {name}
              </ActionButton>
            ))}
            <ActionButton
              action={deleteBooking.bind(null, booking.id)}
              sure="Yes, delete for good"
            >
              Delete
            </ActionButton>
          </div>
        </section>
        <section className="panel">
          <h2>Message for the guest</h2>
          <p className="msg">{message}</p>
          <a className="btn" href={link} target="_blank" rel="noopener">
            Open in WhatsApp
          </a>
          <small className="mu">
            Changing the status sends nothing by itself. WhatsApp opens with this
            message, and you press send.
          </small>
        </section>
      </div>
    </>
  );
}
