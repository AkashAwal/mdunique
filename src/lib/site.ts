export const site = {
  name: "MD Unique Global",
  tagline: "Elevating exports",
  /** Vercel sets this to the live production address, including a custom domain once one is connected. */
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.mduniqueglobal.com",
  description: "Compostable bagasse tableware and food packaging: meal trays, plates, bowls, clamshells, containers and cups.",
  /** International format, digits only. */
  whatsappNumber: "917500550037",
  phone: "+91 75005 50037",
  email: "mduniqueglobal@gmail.com",
  instagram: "https://www.instagram.com/mduniqueglobal",
  founder: { name: "Ankit Jain", linkedin: "https://www.linkedin.com/in/ankit-jain" },
  address: {
    streetAddress: "489, Katra Ishwar Bhawan, Khari Baoli, Chandni Chowk",
    addressLocality: "Delhi",
    postalCode: "110006",
    addressCountry: "IN",
  },
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function inquireHref(product?: string) {
  return whatsappUrl(product ? `Hi, I would like to inquire about ${product}.` : "Hi, I have an inquiry.");
}
