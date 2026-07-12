import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { buildMeta, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: buildMeta({
      title: "Terms & Conditions",
      description: "The terms governing your use of Smart Calculator Hub.",
      path: "/terms",
    }),
    links: canonicalLink("/terms"),
  }),
  component: () => (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: "Terms", href: "/terms" }]}>
      <article className="mx-auto max-w-3xl px-4 md:px-6 py-12 space-y-4 text-muted-foreground">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Terms & Conditions</h1>
        <p>By using Smart Calculator Hub, you agree to these terms.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Use of the site</h2>
        <p>You may use the calculators for personal or business purposes. You must not attempt to disrupt or reverse-engineer the service.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Accuracy</h2>
        <p>
          We aim to provide accurate results based on standard formulas and public data. Results are for informational purposes only and
          do not constitute financial, legal or professional advice.
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Liability</h2>
        <p>We are not liable for decisions made based on the outputs of this website. Always verify important numbers with a qualified professional.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Changes</h2>
        <p>We may update these terms at any time. Continued use after changes constitutes acceptance of the new terms.</p>
      </article>
    </PageShell>
  ),
});
