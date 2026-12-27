"use client";

import { QRCodeSVG } from "qrcode.react";

export function UpiQrCard({
  upiId,
  businessName,
}: {
  upiId: string;
  businessName?: string;
}) {
  if (!upiId?.trim()) return null;

  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(businessName || "Business")}&cu=INR`;

  return (
    <div className="inline-flex flex-col items-center rounded-2xl border border-black/10 bg-white p-4 text-center text-[#1C1F1D] shadow-sm">
      <div className="rounded-xl bg-white p-2">
        <QRCodeSVG value={upiUri} size={132} level="M" />
      </div>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-emerald-800">
        Scan &amp; Pay via UPI
      </p>
      <p className="mt-0.5 text-sm font-bold">{upiId}</p>
    </div>
  );
}
