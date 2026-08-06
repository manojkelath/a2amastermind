import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { sanityFetch } from "@/sanity/lib/fetch";
import { postBySlugQuery, postSlugsQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { formatDate } from "@/lib/formatDate";
import PortableTextRenderer from "@/components/PortableTextRenderer";
import CategoryPill from "@/components/CategoryPill";
import AuthorCard from "@/components/AuthorCard";
import type { PostDetailData } from "@/types";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const slugs: string[] = await client.fetch(postSlugsQuery);
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

// Deliberately not swallowing errors here: a thrown error renders the error
// boundary and is retried, whereas returning null would call notFound() and
// bake a 404 into the cached page for a post that actually exists.
async function getPost(slug: string): Promise<PostDetailData | null> {
  return sanityFetch<PostDetailData | null>({
    query: postBySlugQuery,
    params: { slug },
    tags: ["post"],
  });
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.mainImage?.asset
        ? [urlFor(post.mainImage).width(1200).url()]
        : [],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <article>
      <div className="mx-auto max-w-prose px-6 pt-16 sm:px-10">
        <Link href="/" className="link-underline text-sm text-muted">
          &larr; All articles
        </Link>

        <div className="mt-8 flex flex-wrap gap-2">
          {post.categories?.map((c) => (
            <CategoryPill key={c.slug.current} title={c.title} />
          ))}
        </div>

        <h1 className="mt-5 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl md:text-[2.75rem]">
          {post.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink/70">
          {post.excerpt}
        </p>

        <div className="mt-8 flex items-center gap-3 border-y border-line py-5 text-sm text-muted">
          <span className="font-medium text-ink">{post.author.name}</span>
          <span aria-hidden>&middot;</span>
          <span>{post.author.role}</span>
          <span aria-hidden>&middot;</span>
          <time dateTime={post.publishedAt}>
            {formatDate(post.publishedAt)}
          </time>
          <span aria-hidden>&middot;</span>
          <span>{post.estimatedReadingTime} min read</span>
        </div>
      </div>

      {post.mainImage?.asset && (
        <div className="relative mx-auto mt-10 aspect-[16/9] w-full max-w-content overflow-hidden bg-line sm:rounded-sm">
          <Image
            src={urlFor(post.mainImage).width(1600).url()}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

      <div className="mx-auto max-w-prose px-6 py-14 sm:px-10">
        <PortableTextRenderer value={post.body} />

        <div className="mt-16">
          <AuthorCard author={post.author} />
        </div>

        <Link
          href="/"
          className="link-underline mt-12 inline-block text-sm font-medium text-rust"
        >
          &larr; Back to all articles
        </Link>
      </div>
    </article>
  );
}
