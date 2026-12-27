import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-5 px-4 py-14 sm:px-6">
        <h1 className="section-heading text-[var(--primary)]">Privacy Policy</h1>
        <p className="text-sm text-[var(--muted)]">
          Effective Date: 27 December 2026
        </p>
        <div className="bs-card space-y-4 p-6 text-sm leading-relaxed">
          <p>
            <strong>1. Data we collect:</strong> When you create a BanaoSite account, we collect your name, email address, and the business information you enter to generate your website. For visitor enquiry forms, we collect only the name, phone number, and message submitted by the visitor.
          </p>
          <p>
            <strong>2. How we use data:</strong> Your data is used solely to host your business website, deliver customer enquiries to your dashboard, and manage your subscription. We never sell your customer enquiry lists.
          </p>
          <p>
            <strong>3. Data protection &amp; deletion:</strong> You may delete any site or request full account deletion by emailing hello@banaosite.in in line with India&apos;s Digital Personal Data Protection principles.
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
