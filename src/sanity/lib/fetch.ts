import type { QueryParams } from "next-sanity";
import { client } from "./client";

/**
 * Single entry point for every server-side Sanity read.
 *
 * Each response is stored in Next's Data Cache under one or more tags, so the
 * `/api/revalidate` webhook can drop it the moment a document changes in the
 * Studio. The `revalidate` window stays on as a safety net for the case where
 * the webhook is misconfigured or a delivery fails — without it, a dropped
 * webhook would freeze the site's content indefinitely.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags,
  revalidate = 60,
}: {
  query: string;
  params?: QueryParams;
  tags: string[];
  revalidate?: number;
}): Promise<T> {
  return client.fetch<T>(query, params, {
    next: { revalidate, tags },
  });
}
