import { breadcrumbs } from "@/lib/schema";
import { JsonLd } from "./JsonLd";
import Link from "next/link";
import { inquireHref } from "@/lib/site";

export function InquireButton({ product, variant = "outline", className = "", children = "Inquire" }: {
  product?: string; variant?: "outline" | "solid" | "light"; className?: string; children?: React.ReactNode;
}) {
  const href = inquireHref(product);
  const external = href.startsWith("http");
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </Link>
  );
}

export function SectionHead({ title, href, link = "View all products" }: { title: string; href?: string; link?: string }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <h2 className="h-section">{title}</h2>
      {href && (
        <Link href={href} className="underline-on shrink-0 text-base lg:text-lg">{link}</Link>
      )}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-3 gap-y-1 pt-6 text-sm lg:pt-9">
      <JsonLd data={breadcrumbs(items)} />
      <Link href="/" className="underline-grow">Home</Link>
      {items.map((item) => (
        <span key={item.label} className="flex gap-x-3">
          <span aria-hidden="true">/</span>
          {item.href ? <Link href={item.href} className="underline-grow">{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}
