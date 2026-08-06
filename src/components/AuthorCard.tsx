import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import type { Author } from "@/types";

export default function AuthorCard({ author }: { author: Author }) {
  return (
    <div className="flex items-start gap-4 rounded-sm border border-line bg-white/40 p-6">
      {author.image?.asset ? (
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-line">
          <Image
            src={urlFor(author.image).width(112).height(112).url()}
            alt={author.name}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-olive/15 font-serif text-lg text-olive">
          {author.name.charAt(0)}
        </div>
      )}
      <div>
        <p className="font-serif text-lg font-medium text-ink">
          {author.name}
        </p>
        <p className="text-xs font-medium uppercase tracking-wide text-rust">
          {author.role}
        </p>
        {author.bio && (
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            {author.bio}
          </p>
        )}
      </div>
    </div>
  );
}
