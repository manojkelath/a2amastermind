import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-6 sm:px-10">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[11px] font-semibold tracking-tight text-paper">
            A2A
          </span>
          <span className="font-serif text-lg font-medium tracking-tight text-ink">
            Mastermind
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <Link href="/" className="link-underline text-ink">
            Articles
          </Link>
          <Link
            href="/studio"
            className="link-underline hidden text-muted sm:inline"
          >
            Editor login
          </Link>
        </nav>
      </div>
    </header>
  );
}
