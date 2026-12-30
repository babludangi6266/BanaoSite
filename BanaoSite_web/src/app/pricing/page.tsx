"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { RisingLines } from "@/components/effects/RisingLines";
import { CurvedTextBadge } from "@/components/effects/CurvedText";
import { api } from "@/lib/api";

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (resp: RazorpayFailureResponse) => void,
  ) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const PLANS = [
  {
    id: "free" as const,
    name: "Free",
    monthly: "₹0",
    yearly: "₹0",
    note: "Start without a card",
    features: [
      "1 website",
      "Free BanaoSite subdomain",
      "All 12 section blocks & 5 templates",
      "WhatsApp, Call, Map & UPI QR",
      "Made with BanaoSite badge",
    ],
  },
  {
    id: "starter" as const,
    name: "Starter",
    monthly: "₹249/month",
    yearly: "₹199/month",
    note: "Billed yearly",
    features: [
      "Up to 2 websites",
      "No BanaoSite badge",
      "All 5 industry templates",
      "Customer enquiries dashboard",
      "Priority WhatsApp support",
    ],
  },
  {
    id: "pro" as const,
    name: "Pro",
    monthly: "₹599/month",
    yearly: "₹499/month",
    note: "Billed yearly",
    features: [
      "Up to 3 websites",
      "No BanaoSite badge",
      "Custom domain support (Phase 1+)",
      "AI chatbot website assistant (Coming soon)",
      "Everything in Starter",
    ],
  },
];

export default function PricingPage() {
  const router = useRouter();
  const [billing, setBilling] = useState<"yearly" | "monthly">("yearly");
  const [busyPlan, setBusyPlan] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    kind: "ok" | "err";
    text: string;
  } | null>(null);

  async function handleUpgrade(planId: "free" | "starter" | "pro") {
    if (planId === "free") {
      router.push("/builder/new");
      return;
    }

    setBusyPlan(planId);
    setStatusMsg(null);

    try {
      let currentUser = await api
        .me()
        .then((r) => r.user)
        .catch(() => null);

      if (!currentUser) {
        const demo = await api.demoLogin();
        currentUser = demo.user;
      }

      const checkout = await api.createCheckout(planId, billing);

      if (checkout.mode === "razorpay") {
        const keyId =
          checkout.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
        if (!window.Razorpay || !keyId) {
          throw new Error(
            "Razorpay checkout script is still loading. Please try again in a moment.",
          );
        }

        const rzp = new window.Razorpay({
          key: keyId,
          amount: checkout.amount,
          currency: checkout.currency,
          name: "BanaoSite",
          description: `${planId.toUpperCase()} Plan (${billing})`,
          order_id: checkout.orderId,
          prefill: {
            name: currentUser.name,
            email: currentUser.email,
          },
          theme: {
            color: "#1A4433",
          },
          handler: async (response: RazorpaySuccessResponse) => {
            try {
              await api.verifyCheckout({
                plan: planId,
                billingCycle: billing,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              });
              setStatusMsg({
                kind: "ok",
                text: `Payment verified! Upgraded to ${planId.toUpperCase()} (${billing}) — Payment ID: ${response.razorpay_payment_id}`,
              });
            } catch (err) {
              setStatusMsg({
                kind: "err",
                text: (err as Error).message || "Payment verification failed",
              });
            } finally {
              setBusyPlan(null);
            }
          },
          modal: {
            ondismiss: () => {
              setBusyPlan(null);
              setStatusMsg({
                kind: "err",
                text: "Payment cancelled before completion.",
              });
            },
          },
        });

        rzp.on("payment.failed", (resp: RazorpayFailureResponse) => {
          setBusyPlan(null);
          setStatusMsg({
            kind: "err",
            text:
              resp.error?.description ||
              resp.error?.reason ||
              "Payment failed. Please try again.",
          });
        });

        rzp.open();
        return;
      }

      // Dev fallback when Razorpay keys are not set
      await api.verifyCheckout({
        plan: planId,
        billingCycle: billing,
        razorpayOrderId: checkout.orderId,
        razorpayPaymentId: `pay_dev_${Date.now()}`,
      });
      setStatusMsg({
        kind: "ok",
        text: `Upgraded to ${planId.toUpperCase()} (${billing}) in local dev mode.`,
      });
      setBusyPlan(null);
    } catch (err) {
      setStatusMsg({
        kind: "err",
        text: (err as Error).message || "Could not start checkout",
      });
      setBusyPlan(null);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
      />
      <FilmGrain />
      <PublicHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6">
        <div className="relative text-center">
          <div className="hidden lg:block lg:absolute lg:right-4 lg:top-0 text-[var(--primary)]">
            <CurvedTextBadge size={102} />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
            Pricing
          </p>
          <RisingLines
            as="h1"
            lines={["Simple plans. Start free."]}
            className="section-heading mt-2 text-[var(--primary)]"
          />
          <p className="mt-2 text-sm text-[var(--muted)]">
            Prices shown before GST. Paid plans are billed yearly by default.
          </p>

          <div className="mt-6 inline-flex items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1">
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`rounded-xl px-4 py-2 text-xs font-bold ${
                billing === "yearly"
                  ? "bg-[#1A4433] text-[#F0E4CC]"
                  : "text-[var(--primary)]"
              }`}
            >
              Yearly (Save ~20%)
            </button>
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-xl px-4 py-2 text-xs font-bold ${
                billing === "monthly"
                  ? "bg-[#1A4433] text-[#F0E4CC]"
                  : "text-[var(--primary)]"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 text-sm font-bold ${
              statusMsg.kind === "ok"
                ? "border-emerald-700/20 bg-emerald-50 text-emerald-950"
                : "border-red-700/20 bg-red-50 text-red-900"
            }`}
          >
            <span>{statusMsg.text}</span>
            {statusMsg.kind === "ok" && (
              <Link
                href="/dashboard"
                className="rounded-lg bg-[#1A4433] px-3 py-1.5 text-xs text-[#F0E4CC]"
              >
                Go to Dashboard →
              </Link>
            )}
          </div>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              whileHover={{ y: -4 }}
              className={`bs-card flex flex-col justify-between p-7 ${
                plan.id === "starter" ? "ring-2 ring-[#C42B1B]" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-bold text-[var(--primary)]">
                    {plan.name}
                  </h2>
                  {plan.id === "starter" && (
                    <span className="rounded-lg bg-[#C42B1B] px-2.5 py-0.5 text-xs font-bold text-white">
                      Popular
                    </span>
                  )}
                </div>
                <p className="font-display mt-4 text-4xl font-extrabold text-[var(--primary)]">
                  {billing === "yearly" ? plan.yearly : plan.monthly}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {billing === "yearly" ? plan.note : "Billed monthly"}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C42B1B]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={busyPlan === plan.id}
                onClick={() => handleUpgrade(plan.id)}
                className="mt-8 w-full rounded-xl bg-[#C42B1B] px-5 py-3 text-sm font-bold text-white hover:bg-[#a82214] disabled:opacity-60"
              >
                {busyPlan === plan.id
                  ? "Opening Checkout..."
                  : plan.id === "free"
                    ? "Start free"
                    : `Choose ${plan.name}`}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-14 bs-card overflow-x-auto p-6">
          <h2 className="font-display text-2xl font-bold text-[var(--primary)]">
            Plan comparison
          </h2>
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="py-3 font-bold">Feature</th>
                <th className="py-3 font-bold">Free</th>
                <th className="py-3 font-bold">Starter</th>
                <th className="py-3 font-bold">Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="py-3">Websites included</td>
                <td className="py-3">1</td>
                <td className="py-3">2</td>
                <td className="py-3">3</td>
              </tr>
              <tr>
                <td className="py-3">BanaoSite badge removed</td>
                <td className="py-3">—</td>
                <td className="py-3">Yes</td>
                <td className="py-3">Yes</td>
              </tr>
              <tr>
                <td className="py-3">Customer enquiries inbox</td>
                <td className="py-3">Basic</td>
                <td className="py-3">Full</td>
                <td className="py-3">Full</td>
              </tr>
              <tr>
                <td className="py-3">Custom domain</td>
                <td className="py-3">—</td>
                <td className="py-3">—</td>
                <td className="py-3">Yes</td>
              </tr>
              <tr>
                <td className="py-3">AI chatbot editor</td>
                <td className="py-3">—</td>
                <td className="py-3">—</td>
                <td className="py-3">Coming soon (Phase 2)</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* FAQ */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            {
              q: "Can I start without a credit card?",
              a: "Yes. Build and publish 1 website on the Free plan with zero payment details.",
            },
            {
              q: "Does the AI chatbot work right now?",
              a: "The AI chatbot is scheduled for Phase 2 and marked Coming soon. Right now, our 5-minute business form fills your entire website automatically.",
            },
          ].map((faq) => (
            <div key={faq.q} className="bs-card p-6">
              <h3 className="font-display text-lg font-bold text-[var(--primary)]">
                {faq.q}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{faq.a}</p>
            </div>
          ))}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
