export default function CategoryPill({ title }: { title: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-olive/30 bg-olive/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-olive">
      {title}
    </span>
  );
}
