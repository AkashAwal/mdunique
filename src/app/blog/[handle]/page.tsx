import { blogPosting } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import { Breadcrumbs, InquireButton } from "@/components/ui";
import { formatDate, posts } from "@/data/posts";

type Props = { params: Promise<{ handle: string }> };

const find = async (params: Props["params"]) => {
  const { handle } = await params;
  return posts.find((p) => p.handle === handle);
};

export function generateStaticParams() {
  return posts.map(({ handle }) => ({ handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return post ? { title: post.title, description: post.intro, alternates: { canonical: `/blog/${post.handle}` } } : {};
}

export default async function ArticlePage({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();
  return (
    <div className="wrap pb-24">
      <JsonLd data={blogPosting(post)} />
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
      <article className="mx-auto max-w-[900px]">
        <h1 className="h-page mt-6">{post.title}</h1>
        <p className="mt-4 text-sm">{formatDate(post.date)}</p>
        <div className="card relative mt-8 aspect-3/2"><Img src={post.image} alt="" priority contain sizes="(max-width: 900px) 100vw, 900px" /></div>
        <div className="rich mt-10">
          <p>{post.intro}</p>
          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
        <InquireButton variant="solid" className="mt-4">Ask us about it</InquireButton>
      </article>
      <section className="mx-auto mt-24 max-w-[900px]">
        <h2 className="h-section mb-8">More articles</h2>
        <div className="grid gap-[30px] md:grid-cols-2">
          {posts.filter((p) => p.handle !== post.handle).map((m) => (
            <Link key={m.handle} href={`/blog/${m.handle}`} className="block">
              <span className="card zoom relative block aspect-4/3"><Img src={m.image} alt="" contain sizes="(max-width: 767px) 100vw, 450px" /></span>
              <h3 className="underline-grow mt-5 inline-block text-lg font-medium">{m.title}</h3>
              <p className="text-muted mt-1 text-sm">{formatDate(m.date)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
