"use client";
import { useState } from "react";
import MenuItem from "./MenuItem";
import Header from "./Header";
import Hero from "./Hero";
import Story from "./Story";
import Events from "./Events";
import BookingForm, { type BookingDraft } from "./BookingForm";
import Contact from "./Contact";
import Faq from "./Faq";
import Footer from "./Footer";
import FilterBar from "./FilterBar";
import ChatBox from "./ChatBox";
import type { Site } from "../data/restaurant";

// The whole public page. app/page.tsx reads the facts and hands them over as "site".
export default function HomePage({ site }: { site: Site }) {
  const [filter, setFilter] = useState("all");
  // Booking details from the assistant, on their way to the booking form
  const [draft, setDraft] = useState<BookingDraft | null>(null);

  function fillForm(booking: BookingDraft) {
    setDraft({ ...booking });
    // Move the guest to the first box they still have to fill in
    document.getElementById("guest-name")?.focus();
  }

  const { words, schedule } = site;
  const visibleDishes =
    filter === "all"
      ? site.dishes
      : site.dishes.filter((d) => d.category === filter);

  return (
    <>
      <Header />
      <main id="top">
        <Hero words={words} />
        <div className="container">
          <section id="menu" aria-labelledby="menu-heading">
            <h2 id="menu-heading" className="menu-title">
              Our Menu
            </h2>
            <FilterBar filter={filter} onChange={setFilter} />
            <ul className="menu-list md:grid-cols-2">
              {visibleDishes.map((dish) => (
                <MenuItem
                  key={dish.id}
                  name={dish.name}
                  description={dish.description}
                  price={dish.price}
                  photo={dish.photo}
                  soldOut={dish.soldOut}
                />
              ))}
            </ul>
            <p className="mt-3 text-sm italic text-muted">
              Sample photos. They show the style of the food, not the exact
              dishes.
            </p>
          </section>
          <Story words={words} />
          <Events words={words} />
          <ChatBox onFillForm={fillForm} />
          <BookingForm
            draft={draft}
            paused={schedule.paused}
            whatsapp={words.whatsapp}
          />
          <Faq words={words} schedule={schedule} />
          <Contact words={words} schedule={schedule} />
        </div>
      </main>
      <Footer address={words.address} />
    </>
  );
}
