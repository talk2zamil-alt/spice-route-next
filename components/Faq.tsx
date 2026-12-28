"use client";

import { Accordion } from "@base-ui/react/accordion";

const faqs = [
  {
    question: "How do I book a table?",
    answer:
      "Fill in the booking form on this page and send your request. Our assistant can also help you choose a date and time and fill in part of the form for you.",
  },
  {
    question: "Do you host private events?",
    answer:
      "Yes. We host celebrations, corporate dinners and family gatherings.",
  },
    {
    question: "What time do you open?",
    answer:
      "Monday to Friday from 12:00 to 22:00, and Saturday and Sunday from 10:00 to 23:00.",
  },
];

export default function Faq() {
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