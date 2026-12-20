import Link from "next/link";
import { trust } from "@/data/content";
import { categories, collectionHref } from "@/lib/catalog";
import { inquireHref, site } from "@/lib/site";
import { Icon } from "./icons";
import { Logo } from "./Logo";
import { Slider } from "./Slider";

export function TrustBar() {
  return (
    <section className="bg-soft py-14 lg:py-20">
      <div className="wrap">
        <Slider itemClass="w-[75%] sm:w-[calc((100%-30px)/2)] lg:w-[calc((100%-90px)/4)]">
          {trust.map((t) => (
            <div key={t.title} className="text-center">
              <span className="text-accent mx-auto flex size-24 items-center justify-center rounded-full bg-white"><Icon name={t.icon} size={48} className="[&_path]:[stroke-width:1.1]" /></span>
              <h3 className="mt-5 text-[21px]">{t.title}</h3>
              <p className="text-muted mx-auto mt-2 max-w-64 text-sm">{t.text}</p>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

const links = [["About us", "/about"], ["All products", "/products"], ["Blog", "/blog"], ["FAQ", "/faq"], ["Contact", "/contact"]];

export function ContactList({ className = "" }: { className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      <li><a href={`tel:${site.phone.replaceAll(" ", "")}`} className="flex items-center gap-3"><Icon name="phone" size={18} />{site.phone}</a></li>
      <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all"><Icon name="mail" size={18} />{site.email}</a></li>
      <li><a href={inquireHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3"><Icon name="chat" size={18} />Message us on WhatsApp</a></li>
      <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3"><Icon name="instagram" size={18} />MD Unique Global on Instagram</a></li>
      <li className="flex gap-3">
        <Icon name="pin" size={18} className="shrink-0" />
        <address className="not-italic">{site.address.streetAddress}, {site.address.addressLocality} – {site.address.postalCode}, India</address>
      </li>
    </ul>
  );
}

export function Footer() {
  const columns = [
    { title: "Quick links", links },
    { title: "Categories", links: categories.map((c) => [c, collectionHref(c)]) },
  ];
  return (
    <footer className="bg-ink text-footer">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-[90px]">
        <div>
          <Logo className="mb-4 h-14 invert" />
          <p className="font-tagline mb-3 text-xl text-white">{site.tagline}</p>
          <p className="max-w-64">Compostable tableware and food packaging made from sugarcane fibre.</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="mb-4 text-[21px]">{col.title}</p>
            <ul className="space-y-1.5">
              {col.links.map(([label, href]) => (
                <li key={href}><Link href={href} className="underline-grow">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="mb-4 text-[21px]">Get in touch</p>
          <ContactList />
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-base">
          <p>Copyright © 2026 {site.name}.</p>
          <a href="https://akashawal.com" target="_blank" rel="noopener" className="underline-grow">Website Developed by Akash Awal</a>
        </div>
      </div>
    </footer>
  );
}
