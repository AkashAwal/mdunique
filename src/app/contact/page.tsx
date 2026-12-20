import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/ui";
import { WhatsAppLogo } from "@/components/WhatsAppLogo";
import { inquireHref, site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

const channels = [
  { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: "phone", label: "Mobile", value: site.phone, href: `tel:${site.phone.replaceAll(" ", "")}` },
  { icon: "instagram", label: "Instagram", value: "@mduniqueglobal", href: site.instagram },
  { icon: "linkedin", label: "LinkedIn", value: site.founder.name, href: site.founder.linkedin },
] as const;

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function ContactPage() {
  return (
    <div className="wrap pb-24 lg:pb-[135px]">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <div className="mx-auto max-w-[560px] text-center">
        <h1 className="h-page mt-5">Contact</h1>
        <p className="mt-4">Tell us which products you are interested in, the quantities you need and where you are.</p>

        <a href={inquireHref()} {...external(inquireHref())} className="mt-9 flex min-h-16 items-center justify-center gap-3 rounded-full bg-[#25d366] px-8 text-xl font-medium text-white transition-[filter] hover:brightness-95">
          <WhatsAppLogo size={30} />
          Chat on WhatsApp
        </a>

        <ul className="mt-6 space-y-3 text-left">
          {channels.map((c) => (
            <li key={c.label}>
              <a href={c.href} {...external(c.href)} className="card hover:!border-ink flex items-center gap-4 p-4 transition-colors">
                <span className="text-accent bg-accent/10 flex size-12 shrink-0 items-center justify-center rounded-full"><Icon name={c.icon} size={24} /></span>
                <span className="min-w-0">
                  <span className="text-muted block text-sm">{c.label}</span>
                  <span className="block text-lg break-words">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
