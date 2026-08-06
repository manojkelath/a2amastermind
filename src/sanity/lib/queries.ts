import { groq } from "next-sanity";

// Shared projection for a post card / list item (kept lightweight —
// no body content — since it's used for index pages).
const postCardProjection = groq`{
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  featured,
  mainImage,
  "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 ),
  author->{name, slug, role, image},
  categories[]->{title, slug}
}`;

export const postsQuery = groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) ${postCardProjection}
`;

export const featuredPostQuery = groq`
  *[_type == "post" && defined(slug.current) && featured == true] | order(publishedAt desc)[0] ${postCardProjection}
`;

export const postSlugsQuery = groq`
  *[_type == "post" && defined(slug.current)][].slug.current
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0]{
    _id,
    title,
    slug,
    excerpt,
    publishedAt,
    mainImage,
    body,
    "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 ),
    author->{name, slug, role, image, bio},
    categories[]->{title, slug}
  }
`;
