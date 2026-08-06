import { sanityFetch } from "@/sanity/lib/fetch";
import { postsQuery, featuredPostQuery } from "@/sanity/lib/queries";
import FeaturedPost from "@/components/FeaturedPost";
import PostCard from "@/components/PostCard";
import type { PostCardData } from "@/types";

export const revalidate = 60;

export default async function HomePage() {
  let posts: PostCardData[] = [];
  let featured: PostCardData | null = null;

  try {
    [posts, featured] = await Promise.all([
      sanityFetch<PostCardData[]>({ query: postsQuery, tags: ["post"] }),
      sanityFetch<PostCardData | null>({
        query: featuredPostQuery,
        tags: ["post"],
      }),
    ]);
  } catch {
    // Sanity isn't configured yet — render the empty state below.
  }

  const rest = featured
    ? posts.filter((p) => p._id !== featured!._id)
    : posts;

  return (
    <>
      <section className="mx-auto max-w-content px-6 pb-4 pt-16 sm:px-10 sm:pt-24">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-rust">
          Agentic AI, in practice
        </p>
        <h1 className="max-w-2xl font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
          Field notes from the people building autonomous systems.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">
          Product managers, project managers, architects, engineers, and
          designers writing about what it actually takes to design, ship, and
          trust agentic AI.
        </p>
      </section>

      {featured && (
        <section className="mx-auto max-w-content px-6 py-10 sm:px-10">
          <FeaturedPost post={featured} />
        </section>
      )}

      <section className="mx-auto max-w-content px-6 py-16 sm:px-10">
        {rest.length > 0 && (
          <h2 className="mb-8 font-serif text-xl font-medium text-ink">
            Latest articles
          </h2>
        )}

        {posts.length === 0 ? (
          <div className="rounded-sm border border-dashed border-line p-12 text-center">
            <p className="font-serif text-xl text-ink">
              No articles published yet.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Connect this site to your Sanity project and add your first
              post from the Studio to see it appear here.
            </p>
            <a
              href="/studio"
              className="link-underline mt-4 inline-block text-sm font-medium text-rust"
            >
              Open Studio &rarr;
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
