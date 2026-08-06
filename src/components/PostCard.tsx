import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { formatDate } from "@/lib/formatDate";
import CategoryPill from "./CategoryPill";
import type { PostCardData } from "@/types";

export default function PostCard({ post }: { post: PostCardData }) {
  return (
    <article className="group flex flex-col">
      <Link href={`/blog/${post.slug.current}`} className="block overflow-hidden rounded-sm">
        {post.mainImage?.asset ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-line">
            <Image
              src={urlFor(post.mainImage).width(800).height(600).url()}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          </div>
        ) : (
          <div className="aspect-[4/3] w-full bg-gradient-to-br from-olive/20 to-rust/10" />
        )}
      </Link>

      <div className="mt-4 flex flex-wrap gap-2">
        {post.categories?.slice(0, 2).map((c) => (
          <CategoryPill key={c.slug.current} title={c.title} />
        ))}
      </div>

      <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-ink">
        <Link href={`/blog/${post.slug.current}`} className="link-underline">
          {post.title}
        </Link>
      </h3>

      <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink/70">
        {post.excerpt}
      </p>

      <div className="mt-4 flex items-center gap-2 text-xs text-muted">
        <span className="font-medium text-ink/80">{post.author.name}</span>
        <span aria-hidden>&middot;</span>
        <span>{post.author.role}</span>
        <span aria-hidden>&middot;</span>
        <span>{post.estimatedReadingTime} min read</span>
      </div>
    </article>
  );
}
