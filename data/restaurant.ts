// The restaurant's starting facts, kept in one place.
// The live facts are in Supabase, where the owner changes them at /owner.
// The website only shows this file if it cannot reach the database.

export type Category = "dinner" | "brunch" | "drinks";

export type Dish = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  photo: string | null;
  soldOut: boolean;
};

// One day of the week. The list always starts with Monday.
export type DayHours = { open: boolean; from: string; to: string };

export type ClosedDay = { date: string; reason: string };

// Everything that decides if a guest can book
export type Schedule = {
  hours: DayHours[];
  closedDays: ClosedDay[];
  paused: boolean;
};

export type Words = {
  eyebrow: string;
  headline: string;
  lead: string;
  story: string;
  values: string[];
  events: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  address: string;
  whatsapp: string;
  heroPhoto: string;
  eventsPhoto: string;
};

export type Site = { dishes: Dish[]; schedule: Schedule; words: Words };

export const categories: Category[] = ["dinner", "brunch", "drinks"];

const weekdays = { open: true, from: "12:00", to: "22:00" };
const weekend = { open: true, from: "10:00", to: "23:00" };

export const defaultSite: Site = {
  dishes: [
    {
      id: 1,
      name: "Pepper soup mussels",
      description: "Scotch bonnet broth, grilled bread",
      price: 9500,
      category: "dinner",
      photo: "/photos/mussels.jpg",
      soldOut: false,
    },
    {
      id: 2,
      name: "Ofada rice and ayamase",
      description: "Slow-cooked beef, green pepper sauce",
      price: 11000,
      category: "dinner",
      photo: "/photos/peppers.jpg",
      soldOut: false,
    },
    {
      id: 3,
      name: "Jollof risotto",
      description: "Grilled prawns, smoked tomato oil",
      price: 13500,
      category: "dinner",
      photo: "/photos/risotto.jpg",
      soldOut: false,
    },
    {
      id: 4,
      name: "Suya-spiced lamb chops",
      description: "Yaji butter, roasted plantain",
      price: 14500,
      category: "dinner",
      photo: "/photos/lamb.jpg",
      soldOut: false,
    },
    {
      id: 5,
      name: "Plantain pancakes",
      description: "Honey, suya-spiced nuts",
      price: 7000,
      category: "brunch",
      photo: "/photos/pancakes.jpg",
      soldOut: false,
    },
    {
      id: 6,
      name: "Moi moi frittata",
      description: "Smoked fish, fresh herbs",
      price: 7500,
      category: "brunch",
      photo: "/photos/frittata.jpg",
      soldOut: false,
    },
    {
      id: 7,
      name: "Akara benedict",
      description: "Poached eggs, pepper hollandaise",
      price: 8500,
      category: "brunch",
      photo: "/photos/benedict.jpg",
      soldOut: false,
    },
    {
      id: 8,
      name: "Chapman",
      description: "Citrus, grenadine, bitters",
      price: 3000,
      category: "drinks",
      photo: "/photos/chapman.jpg",
      soldOut: false,
    },
    {
      id: 9,
      name: "Zobo spritz",
      description: "Hibiscus, ginger, sparkling water",
      price: 3500,
      category: "drinks",
      photo: "/photos/zobo.jpg",
      soldOut: false,
    },
    {
      id: 10,
      name: "Cold-brew coffee",
      description: "Tigernut milk, brown sugar",
      price: 3500,
      category: "drinks",
      photo: "/photos/coffee.jpg",
      soldOut: false,
    },
  ],
  schedule: {
    hours: [weekdays, weekdays, weekdays, weekdays, weekdays, weekend, weekend],
    closedDays: [],
    paused: false,
  },
  words: {
    eyebrow: "Nigerian-fusion dining in Wuse 2, Abuja",
    headline: "Where Abuja Gathers for Dinner and Brunch",
    lead: "Familiar Nigerian flavours cooked with global technique, for dinner dates, family tables and slow weekend brunches.",
    story:
      "Spice Route Kitchen began with a simple idea: the food people grew up on, cooked with the care and technique of a modern kitchen.\n\nWe follow the flavours of the old trade routes, from suya spice and smoked fish to hibiscus and tigernut, and bring them to one table in Wuse 2.",
    values: [
      "Familiar flavours, carefully cooked",
      "Warm service for every table",
      "Fair prices, clearly shown",
    ],
    events: [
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
    ],
    faqs: [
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
    ],
    address: "Wuse 2, Abuja",
    // Placeholder, not a real number. Never commit a real one here.
    whatsapp: "2340000000000",
    // Empty means: show the moving dish
    heroPhoto: "",
    eventsPhoto: "/photos/table.jpg",
  },
};
