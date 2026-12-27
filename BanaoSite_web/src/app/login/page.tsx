"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [devOtpHint, setDevOtpHint] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleRequestOtp(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await api.requestOtp(email);
      setOtpSent(true);
      if (res.devOtp) setDevOtpHint(res.devOtp);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.verifyOtp(email, otpCode, name || undefined);
      router.push("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDemoLogin() {
    setBusy(true);
    setError("");
    try {
      await api.demoLogin();
      router.push("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogleDev() {
    setBusy(true);
    setError("");
    try {
      await api.googleLogin(
        email.trim() || "owner@gmail.com",
        name.trim() || "Shop Owner",
      );
      router.push("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-14 sm:px-6">
        <div className="bs-card w-full p-7 shadow-sm">
          <h1 className="font-display text-3xl font-extrabold text-[var(--primary)]">
            Sign in to BanaoSite
          </h1>
          <p className="mt-1.5 text-sm text-[var(--muted)]">
            Manage your sites, publish updates, and check customer enquiries.
          </p>

          {!otpSent ? (
            <form onSubmit={handleRequestOtp} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourshop.in"
                  className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Your Name (optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Verma"
                  className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-[#C42B1B] px-5 py-3 text-sm font-bold text-white hover:bg-[#a82214]"
              >
                {busy ? "Sending code..." : "Send Email OTP"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
              <p className="text-sm font-semibold text-[var(--primary)]">
                Enter the 6-digit code sent to {email}
              </p>
              {devOtpHint && (
                <div className="rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900">
                  Local dev mode OTP: <span className="font-mono">{devOtpHint}</span>
                </div>
              )}
              <input
                type="text"
                required
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="123456"
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-center font-mono text-lg tracking-widest text-[#1C1F1D]"
              />
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-[#1A4433] px-5 py-3 text-sm font-bold text-white"
              >
                {busy ? "Verifying..." : "Verify & Continue"}
              </button>
            </form>
          )}

          {error && (
            <p className="mt-3 text-sm font-semibold text-red-700">{error}</p>
          )}

          <div className="my-6 flex items-center gap-3 text-xs text-[var(--muted)]">
            <div className="h-px flex-1 bg-[var(--border)]" />
            <span>OR</span>
            <div className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={handleGoogleDev}
              className="w-full rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm font-bold text-[#1C1F1D] hover:bg-slate-50"
            >
              Continue with Google (Dev)
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={handleDemoLogin}
              className="w-full rounded-xl bg-[#1A4433] px-4 py-2.5 text-sm font-bold text-[#F0E4CC] hover:opacity-90"
            >
              1-Click Demo Owner Sign-in
            </button>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
