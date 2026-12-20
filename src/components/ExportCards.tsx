import { exportPromises } from "@/data/content";
import { Icon } from "./icons";
import { SectionHead } from "./ui";

export function ExportCards({ title = "Exporting with us" }: { title?: string }) {
  return (
    <section className="wrap section">
      <SectionHead title={title} href="/contact" link="Talk to us" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
        {exportPromises.map((c) => (
          <li key={c.title} className="card flex items-start gap-4 p-5 transition-shadow duration-300 hover:shadow-lg lg:p-7">
            <span className="text-accent bg-accent/10 flex size-14 shrink-0 items-center justify-center rounded-full"><Icon name={c.icon} size={28} /></span>
            <div>
              <h3 className="text-xl">{c.title}</h3>
              <p className="text-muted mt-2 text-sm">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
