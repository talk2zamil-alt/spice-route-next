// The photos on the site, kept in one place.
// They are free to use, but each photographer must be named (licence CC BY 2.0).
// The page /photo-credits shows this list.

export type Photo = {
  src: string;
  alt: string;
  title: string;
  by: string;
  link: string;
};

// The moving dish at the top of the home page (a 3D picture made for this site)
export const heroDish = {
  video: "/hero/jollof.mp4",
  // Shown while the video loads, and to guests who prefer less movement
  still: "/hero/jollof.jpg",
  alt: "A bowl of jollof rice with suya and fried plantain, steaming, with peppers and onions floating above it",
};

export const eventsPhoto: Photo = {
  src: "/photos/table.jpg",
  alt: "A table set for dinner, with roses in the middle",
  title: "Dinner table",
  by: "Gunnar Grimnes",
  link: "https://www.flickr.com/photos/gromgull/486360327",
};

// The sample photos of the first ten dishes
export const dishPhotos: Record<number, Photo> = {
  1: {
    src: "/photos/mussels.jpg",
    alt: "A plate of mussels with toasted bread",
    title: "Mussels",
    by: "Peter Alfred Hess",
    link: "https://www.flickr.com/photos/peterhess/5827682604",
  },
  2: {
    src: "/photos/peppers.jpg",
    alt: "Red, yellow and green scotch bonnet peppers",
    title: "scotch bonnet chillies",
    by: "_sarchi",
    link: "https://www.flickr.com/photos/sarchi/142191969",
  },
  3: {
    src: "/photos/risotto.jpg",
    alt: "Orange tomato risotto",
    title: "tomato risotto",
    by: "blue.tofu",
    link: "https://www.flickr.com/photos/bluetofu/2063595395",
  },
  4: {
    src: "/photos/lamb.jpg",
    alt: "Lamb chops in a brown sauce",
    title: "Free Range Australian Lamb Chops @ Edge Restaurant",
    by: "Lehigh Valley, PA",
    link: "https://www.flickr.com/photos/lehighvalleypa/8091054818",
  },
  5: {
    src: "/photos/pancakes.jpg",
    alt: "Five golden pancakes on a plate",
    title: "American Pancakes",
    by: "Dirk Olbertz",
    link: "https://www.flickr.com/photos/dirk_olbertz/4180636481",
  },
  6: {
    src: "/photos/frittata.jpg",
    alt: "A baked frittata with rosemary",
    title: "chickpea & rosemary baked frittata",
    by: "jules",
    link: "https://www.flickr.com/photos/stone-soup/5177074445",
  },
  7: {
    src: "/photos/benedict.jpg",
    alt: "A poached egg on a fried cake, with yellow and red sauce",
    title: "Eggs benedict with crab cakes",
    by: "Kai Chan Vong",
    link: "https://www.flickr.com/photos/kaichanvong/5498401790",
  },
  8: {
    src: "/photos/chapman.jpg",
    alt: "A red drink with ice and citrus peel",
    title: "#NegroniWeek",
    by: "epicbeer",
    link: "https://www.flickr.com/photos/epicbeer/18425071382",
  },
  9: {
    src: "/photos/zobo.jpg",
    alt: "A deep red drink with ice",
    title: "Happy thanksgiving! #nofilter #negroni",
    by: "Bryan Maleszyk",
    link: "https://www.flickr.com/photos/75573394@N00/11112196186/",
  },
  10: {
    src: "/photos/coffee.jpg",
    alt: "A tall glass of iced coffee with milk",
    title: "Cold-Brewed Iced Coffee",
    by: "thebittenword.com",
    link: "https://www.flickr.com/photos/galant/2575455378",
  },
};

export const allPhotos = [...Object.values(dishPhotos), eventsPhoto];

// The description of a sample photo. A photo that the owner uploads has none here.
export function photoAlt(src: string) {
  return allPhotos.find((photo) => photo.src === src)?.alt;
}
