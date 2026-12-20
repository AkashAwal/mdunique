import Link from "next/link";
import { categories, duoBanners, promoTiles, qualities, readyToServe } from "@/data/content";
import { formatDate, posts } from "@/data/posts";
import { inCollection, type Product } from "@/lib/catalog";
import { Icon } from "../icons";
import { Img } from "../Img";
import { ProductCard, productSlide } from "../ProductCard";
import { Slider } from "../Slider";
import { InquireButton, SectionHead } from "../ui";

const blend = "[&_img]:mix-blend-multiply [&_img]:brightness-[1.035]";

export function Categories() {
  return (
    <section className="wrap section">
      <SectionHead title="Shop by category" />
      <Slider itemClass="w-[42%] sm:w-[calc((100%-48px)/4)] lg:w-[calc((100%-180px)/7)]">
        {categories.map((c) => (
          <Link key={c.title} href={c.href} className="block text-center">
            <span className="card zoom relative block aspect-square"><Img src={c.image} alt="" sizes="240px" contain /></span>
            <span className="mt-4 block text-base lg:text-lg"><span className="underline-grow">{c.title}</span></span>
          </Link>
        ))}
      </Slider>
    </section>
  );
}

export function ProductRow({ title, products, href = "/products" }: { title: string; products: Product[]; href?: string }) {
  return (
    <section className="wrap section">
      <SectionHead title={title} href={href} />
      <Slider itemClass={productSlide}>
        {products.map((p) => <ProductCard key={p.handle} product={p} />)}
      </Slider>
    </section>
  );
}

export function PromoTiles() {
  return (
    <section className="wrap section grid gap-4 md:grid-cols-3 lg:gap-[30px]">
      {promoTiles.map((t) => (
        <Link key={t.title} href={t.href} className="zoom-parent rounded-card flex flex-col overflow-hidden text-center" style={{ background: t.bg }}>
          <span className="zoom relative block aspect-square"><Img src={t.image} alt="" sizes="(max-width: 767px) 100vw, 33vw" contain className={blend} /></span>
          <span className="flex flex-col items-center px-5 pt-5 pb-9">
            <span className="text-sm">{t.eyebrow}</span>
            <span className="h-tile mt-2 mb-5">{t.title}</span>
            <span className="btn btn-solid">Show more</span>
          </span>
        </Link>
      ))}
    </section>
  );
}

export function IntroBanner() {
  return (
    <section className="wrap section">
      <div className="rounded-card flex min-h-[460px] flex-col items-center justify-center bg-[#e2ede2] px-6 py-16 text-center text-[#282d29] lg:min-h-[540px]">
        <p className="text-sm uppercase">Sugarcane, not plastic</p>
        <h2 className="h-hero mt-6 max-w-3xl leading-none">Serve every meal on something <em>the earth can take back</em></h2>
        <p className="mt-6 max-w-xl">Bagasse is the fibre left over from sugarcane. We supply it as tableware and food packaging that is compostable and biodegradable.</p>
        <div className="mt-9 flex gap-3">
          <Link href="/about" className="btn btn-solid uppercase">About us</Link>
          <Link href="/faq" className="btn btn-outline">F.A.Q.</Link>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="flex items-center gap-10 pr-10">
      <span>Choose <Link href="/products" className="underline-on italic">greener</Link> alternatives</span>
      <span className="relative block size-24 lg:size-32">
        <Img src="/products/hexa-plate-1.webp" alt="" sizes="130px" contain />
      </span>
    </span>
  ));
  return (
    <section className="section text-accent overflow-hidden text-[48px] font-medium whitespace-nowrap lg:text-[90px]">
      <div className="animate-marquee flex w-max items-center">
        <div className="flex">{items}</div>
        <div className="flex" aria-hidden="true" inert>{items}</div>
      </div>
    </section>
  );
}

export function DuoBanners() {
  return (
    <section className="wrap section">
      <SectionHead title="Two ranges, one material" />
      <div className="grid gap-4 md:grid-cols-2 lg:gap-[30px]">
        {duoBanners.map((b) => (
          <Link key={b.title} href={b.href} style={{ background: b.bg }} className="zoom-parent rounded-card relative flex min-h-80 flex-col justify-end overflow-hidden p-6 lg:min-h-[420px] lg:p-9">
            <span className="zoom absolute inset-y-0 right-0 w-[60%]"><Img src={b.image} alt="" sizes="(max-width: 767px) 60vw, 30vw" contain className={blend} /></span>
            <span className="relative max-w-[45%]">
              <span className="block text-sm">{b.eyebrow}</span>
              <span className="h-tile my-3 block">{b.title}</span>
              <span className="mb-4 block text-sm">{b.text}</span>
              <span className="btn btn-solid !px-5 whitespace-nowrap">{b.cta}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Qualities() {
  return (
    <section className="wrap section">
      <SectionHead title="Why bagasse" />
      <Slider itemClass="w-[55%] sm:w-[calc((100%-60px)/3)] lg:w-[calc((100%-120px)/5)]">
        {qualities.map((q) => (
          <div key={q.title} className="group text-center">
            <span className="mx-auto flex size-32 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105" style={{ background: q.bg }}>
              <Icon name={q.icon} size={60} className="[&_path]:[stroke-width:1]" />
            </span>
            <h3 className="mt-5 text-[19px]">{q.title}</h3>
            <p className="text-muted mt-2 text-sm">{q.text}</p>
          </div>
        ))}
      </Slider>
    </section>
  );
}

export function ReadyToServe() {
  return (
    <section className="wrap section">
      <SectionHead title="Ready to serve" />
      <div className="bg-soft rounded-card grid overflow-hidden lg:grid-cols-2">
        <div className="relative min-h-80 bg-[#f3ead8]"><Img src="/products/9cp-meal-tray-1.webp" alt="Nine compartment tray filled with a full meal" sizes="(max-width: 1023px) 100vw, 50vw" contain className={blend} /></div>
        <div className="min-w-0 p-4 lg:p-8">
          <Slider gap="gap-4" itemClass="w-[75%] sm:w-[calc((100%-16px)/2)]">
            {readyToServe.map((p) => <ProductCard key={p.handle} product={p} />)}
          </Slider>
        </div>
      </div>
    </section>
  );
}

export function SampleBanner() {
  return (
    <section className="wrap section">
      <div className="rounded-card bg-ink flex min-h-80 flex-col items-center justify-center px-6 py-16 text-center text-white">
        <p className="text-sm uppercase">Try before you order</p>
        <h2 className="h-hero my-4 max-w-2xl leading-none">Test it with your own food</h2>
        <p className="max-w-md">Ask us about samples of the trays, plates and boxes you have in mind.</p>
        <InquireButton product="product samples" variant="light" className="mt-7">Ask for samples</InquireButton>
      </div>
    </section>
  );
}

export function PlatesGrid() {
  return (
    <section className="wrap section">
      <SectionHead title="Plates and platters" href="/collections/plates-platters" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-[30px]">
        {inCollection("plates-platters").map((p) => <ProductCard key={p.handle} product={p} />)}
      </div>
    </section>
  );
}

export function ArticleRow() {
  return (
    <section className="wrap section">
      <SectionHead title="Latest articles" href="/blog" link="Visit the blog" />
      <Slider itemClass="w-[80%] sm:w-[calc((100%-30px)/2)] lg:w-[calc((100%-60px)/3)]">
        {posts.map((post) => (
          <Link key={post.handle} href={`/blog/${post.handle}`} className="block">
            <span className="card zoom relative block aspect-4/3"><Img src={post.image} alt="" sizes="(max-width: 1023px) 80vw, 33vw" contain /></span>
            <span className="text-muted mt-4 block text-sm">{formatDate(post.date)}</span>
            <h3 className="underline-grow mt-2 inline-block text-lg leading-tight font-medium">{post.title}</h3>
          </Link>
        ))}
      </Slider>
    </section>
  );
}
