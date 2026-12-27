import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-5 px-4 py-14 sm:px-6">
        <h1 className="section-heading text-[var(--primary)]">Terms of Service</h1>
        <div className="bs-card space-y-4 p-6 text-sm leading-relaxed">
          <p>
            <strong>1. Acceptable use:</strong> You are responsible for the accuracy and legality of business information, prices, and photos published on your BanaoSite subdomain. Impersonation, phishing, or unauthorized sale of prescription medicines online is strictly prohibited.
          </p>
          <p>
            <strong>2. Medical store rule:</strong> Medical store templates are provided strictly as store catalogues and enquiry pages, not for direct online sale of regulated prescription drugs.
          </p>
          <p>
            <strong>3. Abuse reporting:</strong> Reported fake or phishing websites may be suspended immediately pending verification.
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
