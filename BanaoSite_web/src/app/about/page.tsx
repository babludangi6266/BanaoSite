import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
          About Us
        </p>
        <h1 className="section-heading mt-2 text-[var(--primary)]">
          Made for local businesses across India
        </h1>

        <blockquote className="mt-8 rounded-2xl border-l-4 border-[#1A4433] bg-[var(--surface)] p-6 text-lg font-semibold leading-relaxed text-[var(--primary)]">
          BanaoSite helps local businesses get online without a developer. A clinic, a cafe or a medical store should not need technical skills to have a good website. We make it as easy as filling a form.
        </blockquote>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="bs-card p-6">
            <h2 className="font-display text-xl font-bold text-[var(--primary)]">
              Who it is for
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Clinics, dental practices, medical stores, neighbourhood cafes, unisex salons, and independent professionals who want WhatsApp enquiries, Google Maps, timings, and UPI QR online in minutes.
            </p>
          </div>
          <div id="contact" className="bs-card p-6">
            <h2 className="font-display text-xl font-bold text-[var(--primary)]">
              Contact details
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Email: hello@banaosite.in
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Support hours: Mon–Sat, 10:00 AM – 7:00 PM IST
            </p>
            <Link
              href="/builder/new"
              className="mt-4 inline-block rounded-xl bg-[#C42B1B] px-4 py-2 text-xs font-bold text-white"
            >
              Build your site free
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
