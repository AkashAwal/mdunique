// All copy and media for the site sections.
import { categories as names, collectionHref, inCollection, pick, slug } from "@/lib/catalog";

const photo = (handle: string, n = 1) => `/products/${handle}-${n}.webp`;

export const menu = [
  { label: "Home", href: "/" },
  {
    label: "Bagasse",
    href: "/collections/bagasse",
    columns: names.map((name) => ({
      title: name,
      href: collectionHref(name),
      links: inCollection(slug(name)).map((p) => ({ label: p.title, href: `/products/${p.handle}` })),
    })),
    promo: { image: photo("9cp-meal-tray"), title: "All products", text: "Sugarcane tableware", cta: "View products", href: "/products" },
  },
  { label: "About us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

export const heroSlides = [
  { image: photo("5cp-takeaway-meal-tray-with-lid"), eyebrow: "Made from sugarcane", lines: ["Good food.", "Greener", "packaging."], color: "#2f3d31", bg: "#e9f0e6", cta: "View products", href: "/products" },
  { image: photo("9cp-meal-tray"), eyebrow: "For weddings and catering", lines: ["The whole", "thali on", "one plate."], color: "#3d3020", bg: "#f3ead8", cta: "Explore plates", href: collectionHref("Plates & Platters") },
  { image: photo("8x8-3cp-clamshell"), eyebrow: "For takeaway and delivery", lines: ["Pack it.", "Close it.", "Send it."], color: "#24343a", bg: "#e2ecee", cta: "Explore boxes", href: collectionHref("Clamshell Boxes") },
];

const categoryPhoto: Record<string, string> = {
  "Meal Trays with Lids": "3cp-takeaway-meal-tray-with-lid",
  "Compartment Trays": "4cp-meal-tray",
  "Serving Trays": "triangle-tray",
  "Plates & Platters": "11-inch-4cp-round-plate",
  "Clamshell Boxes": "8x8-clamshell",
  "Food Containers": "container",
  Bowls: "hexa-bowl",
  Cups: "250-ml-glass-with-cup-lid",
};

export const categories = names.map((title) => ({ title, image: photo(categoryPhoto[title]), href: collectionHref(title) }));

export const promoTiles = [
  { eyebrow: "For the lunch rush", title: "Meal trays", image: photo("6cp-meal-tray"), bg: "#ebe0c9", href: collectionHref("Compartment Trays") },
  { eyebrow: "To go", title: "Clamshells", image: photo("9x6-clamshell"), bg: "#cfded3", href: collectionHref("Clamshell Boxes") },
  { eyebrow: "Sweets and sides", title: "Bowls", image: photo("round-bowl"), bg: "#cddce4", href: collectionHref("Bowls") },
];

export const duoBanners = [
  { eyebrow: "Oil and grease resistant", title: "Performance", text: "For gravies, curries and fried food.", cta: "View products", image: photo("5cp-meal-tray"), bg: "#e5ecdf", href: "/collections/performance" },
  { eyebrow: "Non-oily and dry food", title: "Utility Lite", text: "For snacks, cakes and dry servings.", cta: "View products", image: photo("hexa-plate"), bg: "#efe7da", href: "/collections/utility-lite" },
];

export const qualities = [
  { title: "Compostable", text: "Returns to the soil after use", icon: "leaf", bg: "#d0e2cb" },
  { title: "Microwave safe", text: "Reheat food in the same tray", icon: "heat", bg: "#e5dfcf" },
  { title: "Freezer safe", text: "Holds up to cold storage", icon: "cold", bg: "#d4e4de" },
  { title: "Oil resistant", text: "Across our Performance range", icon: "drop", bg: "#e6cfcf" },
  { title: "Plant fibre", text: "Sugarcane, not plastic or foam", icon: "cane", bg: "#d3e2e1" },
] as const;

export const readyToServe = pick("5cp-meal-tray", "4cp-meal-tray", "9x6-clamshell", "container", "hexa-bowl", "8x8-clamshell");

export const hotspots = [
  { x: 16, y: 66, title: "A long section for the main", text: "Room for a proper helping of rice or a stack of breads." },
  { x: 17, y: 30, title: "Sides stay apart", text: "Separate wells keep curries, salad and sweets from running together." },
  { x: 37, y: 52, title: "Holds its shape", text: "Firm moulded walls carry hot, saucy food from counter to table." },
  { x: 76, y: 50, title: "Its own lid", text: "Close the tray and it is ready for delivery." },
];

export const trust = [
  { title: "Plant-based", text: "Made from fibre left over after sugarcane is pressed", icon: "cane" },
  { title: "Compostable", text: "Biodegradable, unlike plastic and foam", icon: "leaf" },
  { title: "Ready for food", text: "Microwave and freezer safe", icon: "heat" },
  { title: "Bulk orders", text: "Tell us what you need and how much", icon: "box" },
] as const;

export const comparison = {
  heads: ["", "Bagasse", "Plastic", "Paper"],
  rows: [
    ["Made from", "Sugarcane fibre", "Petroleum", "Wood pulp"],
    ["Time to decompose", "30–90 days", "400+ years", "2–6 months"],
    ["Compostable", "Yes", "No", "Only if uncoated"],
    ["Microwave safe", "Yes", "Depends on type", "Limited"],
    ["Hot and oily food", "Strong (Performance range)", "Strong", "Soaks through unless coated"],
  ],
};

export const faqs = [
  { q: "What is bagasse?", a: "Bagasse is the fibre that remains after sugarcane is crushed for juice. It is pulped and moulded under heat into plates, bowls, trays and boxes." },
  { q: "Is it really compostable?", a: "Yes. Bagasse is compostable and biodegradable. It typically breaks down in about 30 to 90 days in composting conditions; the time depends on temperature, moisture and how it is composted." },
  { q: "Can it be used in a microwave or freezer?", a: "Yes, bagasse tableware is microwave and freezer safe. The clear lid on our round takeaway bowl is PET, so remove it before heating." },
  { q: "What is the difference between Performance and Utility Lite?", a: "Performance products are oil and grease resistant and suit gravies and fried food. Utility Lite products are meant for non-oily and dry food." },
  { q: "What is the minimum order?", a: "It varies by product. Send us an inquiry with the items and quantities you have in mind and we will confirm." },
  { q: "How do I get a price?", a: "Press Inquire on any product, or message us, and tell us the sizes, quantities and delivery location. We will reply with a quote." },
  { q: "Can I try samples first?", a: "Ask us for samples when you inquire, so you can test them with your own food before ordering." },
];

export const exportPromises = [
  { icon: "globe", title: "Worldwide shipping", text: "We ship from India to buyers around the world, by sea or air." },
  { icon: "tag", title: "Best rates", text: "Competitive pricing on bulk and repeat orders, quoted for your quantities." },
  { icon: "shield", title: "Customs cleared", text: "We handle export customs clearance and the paperwork that goes with it." },
  { icon: "box", title: "Export-ready packaging", text: "Packed in sturdy cartons to protect your order in transit." },
  { icon: "leaf", title: "Eco-friendly products", text: "Compostable tableware made from sugarcane fibre." },
  { icon: "chat", title: "One point of contact", text: "From inquiry to delivery, reach us by WhatsApp, phone or email." },
] as const;
