export interface Author {
  name: string;
  slug: { current: string };
  role: string;
  image?: import("sanity").Image;
  bio?: string;
}

export interface Category {
  title: string;
  slug: { current: string };
}

export interface PostCardData {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt: string;
  publishedAt: string;
  featured?: boolean;
  mainImage?: import("sanity").Image;
  estimatedReadingTime: number;
  author: Author;
  categories?: Category[];
}

export interface PostDetailData extends PostCardData {
  body: any;
}
