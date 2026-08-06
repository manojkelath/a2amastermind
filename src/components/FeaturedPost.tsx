import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import CategoryPill from "./CategoryPill";
import type { PostCardData } from "@/types";

export default function FeaturedPost({ post }: { post: PostCardData }) {
  return (
    <Link
      href={`/blog/${post.slug.current}`}
      className="group grid grid-cols-1 gap-8 overflow-hidden rounded-sm border border-line bg-white/40 p-2 sm:p-3 md:grid-cols-2 md:items-stretch"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-line md:aspect-auto">
        {post.mainImage?.asset ? (
          <Image
            src={urlFor(post.mainImage).width(1200).height(900).url()}
            alt={post.title}
            fill
            priority
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-olive/20 to-rust/10" />
        )}
      </div>
      <div className="flex flex-col justify-center px-4 py-6 sm:px-6 md:py-10">
        <span className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-rust">
          Featured
        </span>
        <div className="mb-3 flex flex-wrap gap-2">
          {post.categories?.slice(0, 2).map((c) => (
            <CategoryPill key={c.slug.current} title={c.title} />
          ))}
        </div>
        <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
          {post.title}
        </h2>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/70">
          {post.excerpt}
        </p>
        <div className="mt-6 flex items-center gap-2 text-sm text-muted">
          <span className="font-medium text-ink/80">{post.author.name}</span>
          <span aria-hidden>&middot;</span>
          <span>{post.author.role}</span>
          <span aria-hidden>&middot;</span>
          <span>{post.estimatedReadingTime} min read</span>
        </div>
      </div>
    </Link>
  );
}
