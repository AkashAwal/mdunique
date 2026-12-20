import { faqPage } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ExportCards } from "@/components/ExportCards";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/ui";
import { faqs } from "@/data/content";

export const metadata: Metadata = { title: "Frequently asked questions", alternates: { canonical: "/faq" } };

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPage(faqs)} />
    <div className="wrap ">
      <Breadcrumbs items={[{ label: "Frequently asked questions" }]} />
      <h1 className="h-page mt-5 mb-8 text-center">Frequently asked questions</h1>
      <div className="mx-auto max-w-[900px]">
        <div className="card divide-line divide-y">
          {faqs.map((f) => (
            <details key={f.q} name="faq" className="group [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-all [&::details-content]:transition-discrete [&::details-content]:duration-300 [&::details-content]:[interpolate-size:allow-keywords] open:[&::details-content]:h-auto">
              <summary className="flex items-center gap-4 p-5 font-medium">
                <Icon name="plus" size={16} className="shrink-0 transition-transform duration-300 group-open:rotate-45" />{f.q}
              </summary>
              <p className="px-5 pb-5 pl-[52px]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
      <ExportCards />
    </>
  );
}
