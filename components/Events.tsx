import Image from "next/image";
import { photoAlt } from "../data/photos";
import type { Words } from "../data/restaurant";

export default function Events({ words }: { words: Words }) {
  return (
    <section id="events" className="section" aria-labelledby="events-heading">
      <h2 id="events-heading" className="section-title">
        Private Dining and Events
      </h2>
      <p className="section-note">
        Sample details for a training project. Final packages to be confirmed.
      </p>
      <Image
        src={words.eventsPhoto}
        alt={photoAlt(words.eventsPhoto) ?? "An event at the restaurant"}
        width={1024}
        height={460}
        sizes="(min-width: 960px) 928px, 100vw"
        unoptimized={!words.eventsPhoto.startsWith("/")}
        className="mb-3 aspect-[1024/460] h-auto w-full rounded-xl object-cover"
      />
      <ul className="event-cards md:grid-cols-3">
        {words.events.map((event) => (
          <li key={event.title} className="event-card">
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}