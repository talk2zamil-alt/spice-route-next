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
const dishes = [
  {
    id: 1,
    name: "Pepper soup mussels",
    description: "Scotch bonnet broth, grilled bread",
    price: 9500,
    category: "dinner",
  },
  {
    id: 2,
    name: "Ofada rice and ayamase",
    description: "Slow-cooked beef, green pepper sauce",
    price: 11000,
    category: "dinner",
  },
  {
    id: 3,
    name: "Jollof risotto",
    description: "Grilled prawns, smoked tomato oil",
    price: 13500,
    category: "dinner",
  },
  {
    id: 4,
    name: "Suya-spiced lamb chops",
    description: "Yaji butter, roasted plantain",
    price: 14500,
    category: "dinner",
  },
  {
    id: 5,
    name: "Plantain pancakes",
    description: "Honey, suya-spiced nuts",
    price: 7000,
    category: "brunch",
  },
  {
    id: 6,
    name: "Moi moi frittata",
    description: "Smoked fish, fresh herbs",
    price: 7500,
    category: "brunch",
  },
  {
    id: 7,
    name: "Akara benedict",
    description: "Poached eggs, pepper hollandaise",
    price: 8500,
    category: "brunch",
  },
  {
    id: 8,
    name: "Chapman",
    description: "Citrus, grenadine, bitters",
    price: 3000,
    category: "drinks",
  },
  {
    id: 9,
    name: "Zobo spritz",
    description: "Hibiscus, ginger, sparkling water",
    price: 3500,
    category: "drinks",
  },
  {
    id: 10,
    name: "Cold-brew coffee",
    description: "Tigernut milk, brown sugar",
    price: 3500,
    category: "drinks",
  },
];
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
            <BookingForm />
                  <Faq />
                  <Contact />
      </main>
            <Footer />
</>
  );
}