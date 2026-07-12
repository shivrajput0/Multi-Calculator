import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { buildMeta, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: buildMeta({
      title: "About Us",
      description: "Learn about Smart Calculator Hub — a free, privacy-first collection of online calculators and converters.",
      path: "/about",
    }),
    links: canonicalLink("/about"),
  }),
  component: () => (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]}>
      <article className="mx-auto max-w-3xl px-4 md:px-6 py-12 prose-neutral">
        <h1 className="text-3xl md:text-4xl font-bold">About Smart Calculator Hub</h1>
        <p className="mt-4 text-muted-foreground">
          Smart Calculator Hub is a free collection of fast, accurate and beautifully designed online calculators.
          Our goal is simple: give you the tool you need in one click, without ads that get in the way of the answer.
        </p>
        <p className="mt-4 text-muted-foreground">
          Everything runs in your browser — we don't store your inputs and we don't track individual calculations.
          Currency rates are pulled live from a public exchange service so you always see up-to-date numbers.
        </p>
        <h2 className="mt-8 text-xl font-semibold">What's next</h2>
        <p className="mt-2 text-muted-foreground">
          We're adding new calculators every month — SIP, GST, mortgage, BMI, discounts, tips and many more. If there's a
          tool you'd like, let us know from the contact page.
        </p>
      </article>
    </PageShell>
  ),
});
