import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[#1A4433] text-[#F0E4CC]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold">
            BanaoSite. Apna business, apni website.
          </p>
          <p className="mt-1 text-sm text-[#F0E4CC]/80">
            Made for Indian clinics, medical stores, cafes, salons, and independents.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          <Link href="/features" className="hover:underline">
            Features
          </Link>
          <Link href="/templates" className="hover:underline">
            Templates
          </Link>
          <Link href="/pricing" className="hover:underline">
            Pricing
          </Link>
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          <Link href="/refund" className="hover:underline">
            Refund
          </Link>
          <Link href="/about#contact" className="hover:underline">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
