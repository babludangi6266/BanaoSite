"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export function EnquiryFormClient({
  subdomain,
  ctaLabel = "Send Enquiry",
}: {
  subdomain?: string;
  ctaLabel?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!subdomain) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    try {
      await api.submitEnquiry({ subdomain, name, phone, message, website });
      setStatus("sent");
      setName("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg((err as Error).message || "Could not send enquiry");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-emerald-700/20 bg-emerald-50 p-6 text-emerald-950">
        <p className="font-bold">Thank you! Enquiry received.</p>
        <p className="mt-1 text-sm">
          The business owner will call or WhatsApp you back shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-semibold underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Honeypot field hidden from real users */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <div>
        <label className="mb-1 block text-sm font-semibold">Your Name</label>
        <input
          type="text"
          required
          minLength={2}
          placeholder="e.g. Priya Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold">Phone / WhatsApp</label>
        <input
          type="tel"
          required
          minLength={6}
          placeholder="e.g. +91 98450 11223"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold">Message</label>
        <textarea
          required
          rows={3}
          minLength={2}
          placeholder="How can we help you?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
        />
      </div>
      {status === "error" && (
        <p className="text-sm font-semibold text-red-700">{errorMsg}</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
        className="w-full rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : ctaLabel}
      </button>
    </form>
  );
}
