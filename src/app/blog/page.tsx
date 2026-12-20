import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { Breadcrumbs } from "@/components/ui";
import { formatDate, posts } from "@/data/posts";

export const metadata: Metadata = { title: "Blog", alternates: { canonical: "/blog" } };

export default function BlogPage() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Blog" }]} />
        <h1 className="h-page mt-5 mb-8">Blog</h1>
      </div>
      <div className="wrap grid gap-x-[30px] gap-y-14 pb-24 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <Link key={post.handle} href={`/blog/${post.handle}`} className="block">
            <span className="card zoom relative block aspect-4/3"><Img src={post.image} alt="" priority={i < 2} contain sizes="(max-width: 767px) 100vw, 500px" /></span>
            <h2 className="underline-grow mt-6 inline-block text-2xl font-medium">{post.title}</h2>
            <p className="text-muted mt-2 text-sm">{formatDate(post.date)}</p>
            <p className="mt-3">{post.intro}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
