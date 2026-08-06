import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

/**
 * Sanity webhook target. Fires on create/update/delete in the Studio and drops
 * the cached queries that touched the affected document type, so a deleted post
 * disappears from the deployed site immediately rather than after the ISR
 * window lapses.
 */
export async function POST(req: NextRequest) {
  try {
    const { body, isValidSignature } = await parseBody<{ _type: string }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 401 }
      );
    }

    if (!body?._type) {
      return NextResponse.json(
        { message: "Bad request: missing _type" },
        { status: 400 }
      );
    }

    // Authors and categories are dereferenced into post projections, so a
    // change to either has to invalidate the post queries as well.
    revalidateTag(body._type);
    if (body._type === "author" || body._type === "category") {
      revalidateTag("post");
    }

    return NextResponse.json({ revalidated: true, type: body._type });
  } catch (err) {
    console.error("Sanity revalidate webhook failed", err);
    return NextResponse.json(
      { message: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
