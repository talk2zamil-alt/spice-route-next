import Image from "next/image";
import { eventsPhoto } from "../data/photos";

const events = [
  {
    title: "Celebrations",
    description:
      "Birthdays, anniversaries and engagement dinners, with a set menu and a dedicated host.",
  },
  {
    title: "Corporate dinners",
    description:
      "Team dinners, client meetings and year-end gatherings, with a quiet space and a fixed price per guest.",
  },
  {
    title: "Family gatherings",
    description:
      "Long tables for family occasions, with sharing platters and a children's menu.",
  },
];

export default function Events() {
  return (
    <section id="events" className="section" aria-labelledby="events-heading">
      <h2 id="events-heading" className="section-title">
        Private Dining and Events
      </h2>
      <p className="section-note">
        Sample details for a training project. Final packages to be confirmed.
      </p>
      <Image
        src={eventsPhoto.src}
        alt={eventsPhoto.alt}
        width={1024}
        height={460}
        sizes="(min-width: 960px) 928px, 100vw"
        className="mb-3 h-auto w-full rounded-xl"
      />
      <ul className="event-cards md:grid-cols-3">
        {events.map((event) => (
          <li key={event.title} className="event-card">
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}