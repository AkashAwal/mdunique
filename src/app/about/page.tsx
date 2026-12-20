import { ExportCards } from "@/components/ExportCards";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductRow } from "@/components/home/sections";
import { Icon } from "@/components/icons";
import { Img } from "@/components/Img";
import { Breadcrumbs } from "@/components/ui";
import { comparison } from "@/data/content";
import { pick } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About us", alternates: { canonical: "/about" } };

const blocks = [
  { title: "The material", image: "/products/9cp-meal-tray-1.webp", bg: "#f3ead8", text: "Bagasse is what remains once sugarcane has given up its juice. The fibre is pulped and moulded into sturdy plates, bowls, trays and boxes, so something left over becomes something useful." },
  { title: "The aim", image: "/products/8x8-3cp-clamshell-1.webp", bg: "#e2ecee", text: "We want the greener choice to be the easy one: tableware that does the job of plastic and foam for caterers, restaurants and delivery kitchens, and is compostable when the meal is over." },
];

const founder = {
  ...site.founder,
  work: ["Import", "Export", "Manufacturing", "Construction", "Real estate"],
};

export default function AboutPage() {
  return (
    <>
      <div className="wrap pb-8">
        <Breadcrumbs items={[{ label: "About us" }]} />
        <h1 className="h-page mt-5">About us</h1>
      </div>
      <section className="border-line border-y">
        <div className="wrap py-14 lg:py-20">
          <div className="max-w-[850px]">
            <h2 className="h-tile">Imagine a world where every meal you serve helps the planet.</h2>
            <p className="mt-4">Plastic takes hundreds of years to decompose, while bagasse products return to nature within months. MD Unique Global offers compostable tableware and food packaging made from sugarcane fibre: meal trays, plates, bowls, clamshells, containers and cups.</p>
          </div>
        </div>
      </section>
      {blocks.map((b, i) => (
        <section key={b.title} className="border-line grid border-b lg:min-h-[540px] lg:grid-cols-2">
          <div style={{ background: b.bg }} className={`relative min-h-80 ${i === 0 ? "lg:order-2" : ""}`}><Img src={b.image} alt="" contain sizes="(max-width: 1023px) 100vw, 50vw" className="[&_img]:mix-blend-multiply" /></div>
          <div className="wrap self-center py-12">
            <h2 className="h-page">{b.title}</h2>
            <p className="mt-4 max-w-md">{b.text}</p>
            <Link href="/products" className="btn btn-solid mt-6">View products</Link>
          </div>
        </section>
      ))}
      <section className="wrap section">
        <div className="bg-soft rounded-card grid gap-10 p-6 md:p-10 lg:grid-cols-[1fr_1.4fr] lg:p-16">
          <div>
            <p className="text-muted text-sm uppercase">Meet the founder</p>
            <h2 className="h-page mt-3">{founder.name}</h2>
            <p className="mt-3 text-lg">Founder and Proprietor, {site.name}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><Icon name="linkedin" size={20} />LinkedIn</a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Icon name="instagram" size={20} />Instagram</a>
            </div>
          </div>
          <div>
            <p className="font-quote text-2xl italic lg:text-[30px]">On a mission to make business opportunities as smooth as they can be, and to take imports and exports from India to a new level.</p>
            <p className="mt-6 max-w-prose leading-relaxed">{founder.name} is a founder and operator of multiple businesses and an official export partner. His work spans importing and exporting, manufacturing, construction and real estate, and he brings that hands-on experience to every partnership.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {founder.work.map((w) => <li key={w} className="border-line rounded-full border bg-white px-4 py-1.5 text-sm">{w}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2 className="h-section mb-7">How bagasse compares</h2>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-soft">
              <tr>{comparison.heads.map((h) => <th key={h} className="p-4 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {comparison.rows.map(([name, ...cells]) => (
                <tr key={name} className="border-line border-t">
                  <th className="p-4 font-medium">{name}</th>
                  {cells.map((c, i) => <td key={i} className={`p-4 ${i === 0 ? "bg-accent/10" : ""}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <ExportCards />
      <ProductRow title="Popular products" products={pick("5cp-takeaway-meal-tray-with-lid", "8x8-3cp-clamshell", "9cp-meal-tray", "round-plate", "hexa-bowl", "250-ml-glass-with-cup-lid")} />
    </>
  );
}
