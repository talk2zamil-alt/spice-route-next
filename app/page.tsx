"use client";
import { useState } from "react";
import MenuItem from "../components/MenuItem";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Story from "../components/Story";
import Events from "../components/Events";
import BookingForm from "../components/BookingForm";
import Contact from "../components/Contact";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import FilterBar from "../components/FilterBar";
import ChatBox from "../components/ChatBox";
import { dishes } from "../data/restaurant";

export default function Home() {
  const [filter, setFilter] = useState("all");

  const visibleDishes =
    filter === "all" ? dishes : dishes.filter((d) => d.category === filter);

  return (
    <>
      <Header />
      <main id="top" className="container">
        <Hero />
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
              />
            ))}
          </ul>
        </section>
        <Story />
        <Events />
        <ChatBox />
        <BookingForm />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
