import type { Product } from "@/lib/catalog";
import type { Post } from "@/data/posts";
import { site } from "@/lib/site";

const url = (path: string) => `${site.url}${path}`;
const organizationId = url("/#organization");
const publisher = { "@id": organizationId };

export const organization = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": organizationId,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: url("/logo.png"),
  image: url("/opengraph-image.jpg"),
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", ...site.address },
  sameAs: [site.instagram],
  founder: { "@type": "Person", name: site.founder.name, jobTitle: "Founder and Proprietor", sameAs: [site.founder.linkedin] },
};

export const website = { "@type": "WebSite", "@id": url("/#website"), name: site.name, url: site.url, publisher };

export const breadcrumbs = (items: { label: string; href?: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ label: "Home", href: "/" }, ...items].map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.label,
    ...(item.href && { item: url(item.href) }),
  })),
});

export function product(p: Product) {
  const page = url(`/products/${p.handle}`);
  const common = {
    description: p.description,
    image: p.images.map(url),
    brand: { "@type": "Brand", name: site.name },
    material: "Bagasse (sugarcane fibre)",
    category: p.category,
  };
  const measures = (v: Product["variants"][number]) => ({
    size: v.size,
    additionalProperty: [
      { "@type": "PropertyValue", name: "Depth", value: v.depth },
      ...(v.volume ? [{ "@type": "PropertyValue", name: "Volume", value: v.volume }] : []),
    ],
  });
  if (p.variants.length === 1) return { "@type": "Product", "@id": page, name: p.title, url: page, sku: p.handle, ...common, ...measures(p.variants[0]) };
  return {
    "@type": "ProductGroup",
    "@id": page,
    name: p.title,
    url: page,
    productGroupID: p.handle,
    variesBy: "https://schema.org/size",
    ...common,
    hasVariant: p.variants.map((v) => ({
      "@type": "Product",
      name: `${p.title}, ${v.label}`,
      sku: `${p.handle}-${v.label.toLowerCase().replaceAll(" ", "-")}`,
      ...common,
      ...measures(v),
    })),
  };
}

export const itemList = (name: string, path: string, products: Product[]) => ({
  "@type": "ItemList",
  name,
  url: url(path),
  numberOfItems: products.length,
  itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: url(`/products/${p.handle}`) })),
});

export const blogPosting = (post: Post) => ({
  "@type": "BlogPosting",
  headline: post.title,
  description: post.intro,
  datePublished: post.date,
  image: url(post.image),
  url: url(`/blog/${post.handle}`),
  author: publisher,
  publisher,
});

export const faqPage = (faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
