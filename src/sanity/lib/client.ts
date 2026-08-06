import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Next's Data Cache is the caching layer here (see lib/fetch.ts). Leaving
  // Sanity's own CDN on would stack a second cache that expires on its own
  // schedule, so a document deleted in the Studio can be served back into a
  // freshly revalidated page.
  useCdn: false,
  perspective: "published",
});
