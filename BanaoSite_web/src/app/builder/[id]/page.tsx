"use client";

import dynamic from "next/dynamic";
import { use } from "react";

const BuilderWorkspace = dynamic(
  () =>
    import("@/components/BuilderWorkspace").then((mod) => mod.BuilderWorkspace),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-[#F0E4CC] text-sm font-bold text-[#1A4433]">
        Loading visual editor...
      </div>
    ),
  },
);

export default function BuilderEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <BuilderWorkspace siteId={id} />;
}
