import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { buildMeta, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: buildMeta({
      title: "Disclaimer",
      description: "Important disclaimer regarding the accuracy of calculators and converters on Smart Calculator Hub.",
      path: "/disclaimer",
    }),
    links: canonicalLink("/disclaimer"),
  }),
  component: () => (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: "Disclaimer", href: "/disclaimer" }]}>
      <article className="mx-auto max-w-3xl px-4 md:px-6 py-12 space-y-4 text-muted-foreground">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Disclaimer</h1>
        <p>
          The information and tools on Smart Calculator Hub are provided "as is" for general information and educational purposes only.
        </p>
        <p>
          While we strive for accuracy, we make no warranties about completeness, reliability or accuracy of any calculation. Currency exchange
          rates are sourced from a public API and may differ from live market rates offered by banks or brokers.
        </p>
        <p>
          Any action you take based on information from this website is strictly at your own risk. For financial or legal decisions, please
          consult a qualified professional.
        </p>
      </article>
    </PageShell>
  ),
});
