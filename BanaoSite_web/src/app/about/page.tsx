import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { HeroZoom } from "@/components/effects/HeroZoom";
import { RisingLines } from "@/components/effects/RisingLines";
import { CurvedTextBadge } from "@/components/effects/CurvedText";
import { ParallaxLayers } from "@/components/effects/ParallaxLayers";
import { LinkPreview } from "@/components/effects/LinkPreview";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <FilmGrain />
      <PublicHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
              About Us
            </p>
            <RisingLines
              as="h1"
              lines={["Made for local businesses", "across India"]}
              className="section-heading mt-2 text-[var(--primary)]"
            />
            <blockquote className="mt-7 rounded-2xl border-l-4 border-[#1A4433] bg-[var(--surface)] p-6 text-lg font-semibold leading-relaxed text-[var(--primary)]">
              BanaoSite helps local businesses get online without a developer. A clinic, a cafe or a medical store should not need technical skills to have a good website. We make it as easy as filling a form.
            </blockquote>
          </div>

          <div className="relative lg:col-span-5">
            <div className="absolute -top-6 -right-3 z-20 hidden text-[var(--primary)] sm:block">
              <CurvedTextBadge size={108} />
            </div>
            <HeroZoom className="rounded-2xl border border-[var(--border)] shadow-md">
              <img
                src="/images/cafe-hero.jpg"
                alt="Independent Indian filter coffee cafe"
                className="h-72 w-full object-cover sm:h-80"
              />
            </HeroZoom>
          </div>
        </div>

        <section className="mt-14">
          <ParallaxLayers
            items={[
              {
                src: "/images/clinic-hero.jpg",
                alt: "Dental and family clinic",
                label: "Clinics & Doctors",
                location: "OPD & Appointments",
                href: "/templates",
              },
              {
                src: "/images/medical-hero.jpg",
                alt: "Neighbourhood pharmacy counter",
                label: "Medical Stores",
                location: "Catalogue & Enquiry",
                href: "/templates",
              },
              {
                src: "/images/salon-hero.jpg",
                alt: "Boutique salon studio",
                label: "Salons & Studios",
                location: "Rate Card & Slots",
                href: "/templates",
              },
            ]}
          />
        </section>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="bs-card p-6">
            <h2 className="font-display text-xl font-bold text-[var(--primary)]">
              Who it is for
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Clinics, dental practices, medical stores, neighbourhood cafes, unisex salons, and independent professionals who want WhatsApp enquiries, Google Maps, timings, and UPI QR online in minutes.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold">
              <LinkPreview
                href="/site/citycare"
                title="City Care Dental Clinic"
                subtitle="Live demo published on BanaoSite"
                image="/images/clinic-hero.jpg"
                className="text-[var(--accent-strong)] underline"
              >
                See live Clinic demo
              </LinkPreview>
              <LinkPreview
                href="/templates"
                title="All 5 Templates"
                subtitle="Pick one and fill your 5-minute form"
                image="/images/salon-hero.jpg"
                className="text-[var(--primary)] underline"
              >
                Browse templates
              </LinkPreview>
            </div>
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
