"use client";
import { useState } from "react";
import MenuItem from "../components/MenuItem";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Story from "../components/Story";
import Events from "../components/Events";
import BookingForm, { type BookingDraft } from "../components/BookingForm";
import Contact from "../components/Contact";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import FilterBar from "../components/FilterBar";
import ChatBox from "../components/ChatBox";
import { dishes } from "../data/restaurant";
import { dishPhotos } from "../data/photos";

export default function Home() {
  const [filter, setFilter] = useState("all");
  // Booking details from the assistant, on their way to the booking form
  const [draft, setDraft] = useState<BookingDraft | null>(null);

  function fillForm(booking: BookingDraft) {
    setDraft({ ...booking });
    // Move the guest to the first box they still have to fill in
    document.getElementById("guest-name")?.focus();
  }

  const visibleDishes =
    filter === "all" ? dishes : dishes.filter((d) => d.category === filter);

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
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
                  photo={dishPhotos[dish.id]}
                />
              ))}
            </ul>
            <p className="mt-3 text-sm italic text-muted">
              Sample photos. They show the style of the food, not the exact dishes.
            </p>
          </section>
          <Story />
          <Events />
          <ChatBox onFillForm={fillForm} />
          <BookingForm draft={draft} />
          <Faq />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
