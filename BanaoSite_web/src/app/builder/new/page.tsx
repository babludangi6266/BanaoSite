import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { BusinessSetupForm } from "@/components/BusinessSetupForm";

export default async function NewSiteBuilderPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const params = await searchParams;
  const templateSlug = params.template || "clinic";

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
            One-Form Setup
          </p>
          <h1 className="section-heading mt-1 text-[var(--primary)]">
            Create your business website in 5 minutes
          </h1>
        </div>

        <BusinessSetupForm initialTemplateSlug={templateSlug} />
      </main>

      <PublicFooter />
    </div>
  );
}
