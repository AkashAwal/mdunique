import { organization } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";
import { Cinzel, Crimson_Text, Outfit } from "next/font/google";
import { Footer, TrustBar } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["400", "500"] });
const crimson = Crimson_Text({ variable: "--font-crimson", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – ${site.tagline}`, template: `%s – ${site.name}` },
  description: site.description,
  verification: { google: "F_t3B0x-5lYY1m7RCtMfnkTnJhwl-dg6_6j5um0Q66o" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${crimson.variable} ${cinzel.variable}`}>
      <body>
        <JsonLd data={organization} />
        <Header />
        <main>{children}</main>
        <TrustBar />
        <Footer />
      </body>
    </html>
  );
}
