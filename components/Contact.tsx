import type { Schedule, Words } from "../data/restaurant";
import { hourRows, niceDate } from "../lib/bookingRules";
import ButtonLink from "./ButtonLink";

export default function Contact({
  words,
  schedule,
}: {
  words: Words;
  schedule: Schedule;
}) {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="section-title">
        Find Us
      </h2>
      <p className="section-note">
        Sample details for a training project. Address and hours to be
        confirmed.
      </p>
      <p>Spice Route Kitchen, {words.address}</p>
      <ul className="hours-list">
        {hourRows(schedule.hours).map((row) => (
          <li key={row.days}>
            <span>{row.days}</span>
            <span>{row.time}</span>
          </li>
        ))}
        {schedule.closedDays.map((day) => (
          <li key={day.date}>
            <span>{niceDate(day.date)}</span>
            <span>Closed</span>
          </li>
        ))}
      </ul>
      <ButtonLink
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(words.address)}`}
        newTab
      >
        Open in Maps
      </ButtonLink>
    </section>
  );
}
