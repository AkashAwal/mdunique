export type Post = { handle: string; title: string; date: string; image: string; intro: string; sections: { heading: string; text: string }[] };

export const posts: Post[] = [
  {
    handle: "what-is-bagasse",
    title: "What is bagasse, and why serve food on it?",
    date: "2026-12-18",
    image: "/products/9cp-meal-tray-1.webp",
    intro: "When sugarcane is crushed for its juice, a heap of fibre is left behind. That fibre is bagasse, and it makes sturdy tableware.",
    sections: [
      { heading: "From field to plate", text: "The fibre is cleaned, pulped and pressed in heated moulds. The result is a firm plate, bowl or box with a natural off-white finish." },
      { heading: "After the meal", text: "Plastic and foam linger for hundreds of years. Bagasse is compostable and biodegradable, so used tableware can go back to the soil along with food scraps." },
      { heading: "Where it works", text: "Caterers, restaurants, cloud kitchens and event organisers use it wherever disposables are needed but plastic is unwelcome." },
    ],
  },
  {
    handle: "performance-or-utility-lite",
    title: "Performance or Utility Lite: which should you pick?",
    date: "2026-12-12",
    image: "/products/5cp-meal-tray-1.webp",
    intro: "Our products come in two ranges. The right one depends on what you are serving.",
    sections: [
      { heading: "Performance", text: "Oil and grease resistant. Choose it for curries, gravies, fried snacks and hot meals that sit for a while before they are eaten." },
      { heading: "Utility Lite", text: "For non-oily and dry food such as cakes, sandwiches, fruit and dry snacks." },
      { heading: "Still unsure?", text: "Tell us your menu when you inquire and we will suggest what fits." },
    ],
  },
  {
    handle: "choosing-the-right-tray",
    title: "Choosing the right tray for your menu",
    date: "2026-12-05",
    image: "/products/8x8-3cp-clamshell-1.webp",
    intro: "Count the dishes first, then decide whether the food is eaten on the spot or travels.",
    sections: [
      { heading: "Eaten on site", text: "Open compartment trays and plates are quick to fill at a counter or buffet. Three sections suit a simple combo; six or nine suit a full thali." },
      { heading: "Travelling", text: "Choose a tray with a lid, or a hinged clamshell. Both close up so food arrives where you put it." },
      { heading: "Extras", text: "Add a small bowl or dona for dessert, raita or a dip." },
    ],
  },
];

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date));
