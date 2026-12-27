"use client";

import { useMemo, useState } from "react";
import { Render } from "@puckeditor/core";
import { createPuckConfig } from "@/puck/config";
import { SiteThemeWrapper } from "@/components/SiteThemeWrapper";
import { api } from "@/lib/api";
import type { PuckData, SiteTheme } from "@/lib/types";

export function SiteRendererClient({
  subdomain,
  data,
  theme,
  showBadge = false,
  enableReport = true,
}: {
  subdomain?: string;
  data: PuckData;
  theme: SiteTheme;
  showBadge?: boolean;
  enableReport?: boolean;
}) {
  const [reportOpen, setReportOpen] = useState(false);
  const [reason, setReason] = useState("Fake or impersonation");
  const [details, setDetails] = useState("");
  const [reportSent, setReportSent] = useState(false);

  const config = useMemo(
    () =>
      createPuckConfig({
        subdomain,
        showBadge,
        onReportClick:
          enableReport && subdomain ? () => setReportOpen(true) : undefined,
      }),
    [subdomain, showBadge, enableReport],
  );

  async function submitReport(e: React.FormEvent) {
    e.preventDefault();
    if (!subdomain) return;
    await api.reportSite({ subdomain, reason, details });
    setReportSent(true);
  }

  return (
    <SiteThemeWrapper theme={theme}>
      <Render config={config} data={data} />

      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-[#1C1F1D] shadow-xl">
            <h3 className="text-lg font-bold">Report fake or phishing site</h3>
            {reportSent ? (
              <div className="mt-4 space-y-3 text-sm">
                <p className="text-emerald-800 font-semibold">
                  Thank you. Our trust team has logged this report.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setReportOpen(false);
                    setReportSent(false);
                  }}
                  className="rounded-xl bg-[#1A4433] px-4 py-2 font-semibold text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submitReport} className="mt-4 space-y-3 text-sm">
                <div>
                  <label className="mb-1 block font-semibold">Reason</label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  >
                    <option>Fake or impersonation</option>
                    <option>Phishing / scam payment link</option>
                    <option>Inappropriate content</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Details</label>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="What looks suspicious?"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReportOpen(false)}
                    className="rounded-xl border border-slate-300 px-4 py-2 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#C42B1B] px-4 py-2 font-semibold text-white"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </SiteThemeWrapper>
  );
}
