// The restaurant's facts, kept in one place.
// The assistant may only use what is written here.

export const dishes = [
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

export const openingHours = [
  { days: "Monday to Friday", time: "12:00 to 22:00" },
  { days: "Saturday and Sunday", time: "10:00 to 23:00" },
];

export const restaurantInfo = {
  name: "Spice Route Kitchen",
  address: "Wuse 2, Abuja",
  events: "Celebrations, corporate dinners and family gatherings.",
  booking: "Guests book with the booking form on this page.",
};
