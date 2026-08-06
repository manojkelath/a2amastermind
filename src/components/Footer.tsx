import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p>
          &copy; {new Date().getFullYear()} A2A Mastermind. Field notes on
          agentic AI.
        </p>
        <div className="flex items-center gap-5">
          <Link href="/" className="link-underline">
            Articles
          </Link>
          <Link href="/studio" className="link-underline">
            Editor login
          </Link>
        </div>
      </div>
    </footer>
  );
}
