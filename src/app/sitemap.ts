import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { allProducts, collections } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/products",
    "/about",
    "/faq",
    "/contact",
    "/blog",
    ...Object.keys(collections).map((handle) => `/collections/${handle}`),
    ...allProducts.map((p) => `/products/${p.handle}`),
    ...posts.map((p) => `/blog/${p.handle}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
