import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";

export default function RefundPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-5 px-4 py-14 sm:px-6">
        <h1 className="section-heading text-[var(--primary)]">Refund Policy</h1>
        <div className="bs-card space-y-4 p-6 text-sm leading-relaxed">
          <p>
            <strong>1. 7-day refund window:</strong> If you upgrade to a paid Starter or Pro plan and are not satisfied within 7 days of your initial payment, email hello@banaosite.in with your Razorpay payment ID for a full refund.
          </p>
          <p>
            <strong>2. Cancellations:</strong> You can cancel renewal anytime before your billing date. Your sites remain active until the end of your current billing period.
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
