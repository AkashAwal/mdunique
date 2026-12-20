import Link from "next/link";
import { sizeSummary, type Product } from "@/lib/catalog";
import { Img } from "./Img";
import { InquireButton } from "./ui";

const sizes = "(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 400px";

export function ProductCard({ product: p, children }: { product: Product; children?: React.ReactNode }) {
  const href = `/products/${p.handle}`;
  return (
    <article className="card group flex h-full flex-col">
      <Link href={href} tabIndex={-1} className="zoom relative block aspect-square">
        <Img src={p.images[0]} alt={p.title} sizes={sizes} contain={!p.fill} />
        {p.images[1] && (
          <Img src={p.images[1]} alt="" sizes={sizes} contain={!p.fill} className="bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 md:p-5">
        <p className="text-muted text-xs uppercase">{p.category}</p>
        <Link href={href}><h3 className="underline-grow inline text-base leading-tight font-medium md:text-xl">{p.title}</h3></Link>
        <p className="text-muted text-sm">{sizeSummary(p)}</p>
        <div className="mt-auto pt-2">
          <InquireButton product={p.title} className="w-full" />
          {children}
        </div>
      </div>
    </article>
  );
}

export const productSlide = "w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-90px)/4)]";
