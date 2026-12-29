"use client";

import { Accordion } from "@base-ui/react/accordion";
import type { Schedule, Words } from "../data/restaurant";
import { hourRows } from "../lib/bookingRules";

export default function Faq({
  words,
  schedule,
}: {
  words: Words;
  schedule: Schedule;
}) {
  // This answer follows the opening hours by itself
  const hours = hourRows(schedule.hours).map((row) =>
    row.time === "Closed"
      ? `${row.days}: closed.`
      : `${row.days}: ${row.time}.`,
  );
  const faqs = [
    ...words.faqs,
    { question: "What time do you open?", answer: hours.join(" ") },
  ];

  return (
    <section id="faq" className="section" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="section-title">
        Common Questions
      </h2>
      <p className="section-note">
        Sample answers for a training project. To be confirmed by the owner.
      </p>
      <Accordion.Root className="border-t border-line">
        {faqs.map((faq) => (
          <Accordion.Item key={faq.question} className="border-b border-line">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-semibold hover:text-accent">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="text-xl text-accent transition group-data-[panel-open]:rotate-45"
                >
                  +
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="pb-4 text-muted">
              {faq.answer}
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
