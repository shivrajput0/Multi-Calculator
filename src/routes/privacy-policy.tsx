import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { buildMeta, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: buildMeta({
      title: "Privacy Policy",
      description: "How Smart Calculator Hub handles data — a privacy-first approach with no tracking of personal calculations.",
      path: "/privacy-policy",
    }),
    links: canonicalLink("/privacy-policy"),
  }),
  component: () => (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy-policy" }]}>
      <article className="mx-auto max-w-3xl px-4 md:px-6 py-12 space-y-4 text-muted-foreground">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Privacy Policy</h1>
        <p>Last updated: {new Date().getFullYear()}</p>
        <p>
          Smart Calculator Hub ("we", "us") respects your privacy. This page describes what we collect and how we use it.
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-6">What we collect</h2>
        <p>
          All calculators run entirely in your browser. Inputs you type are not sent to our servers and are not stored.
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Analytics and cookies</h2>
        <p>
          We may use basic, anonymous analytics to understand which pages are popular. If we display ads, third-party ad networks
          (such as Google AdSense) may set cookies to serve relevant advertising. You can opt out via your browser or Google Ad settings.
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Third-party services</h2>
        <p>
          The currency converter calls a public exchange-rate API to fetch live rates. No personal information is sent with these requests.
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Contact</h2>
        <p>For any privacy question, please reach us via the <a href="/contact" className="text-primary hover:underline">contact page</a>.</p>
      </article>
    </PageShell>
  ),
});
