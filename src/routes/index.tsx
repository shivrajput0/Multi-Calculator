import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Search, Zap, ShieldCheck, Sparkles, Smartphone } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { CALCULATORS } from "@/lib/calculators";
import { buildMeta, canonicalLink, jsonLdScript, SITE_NAME } from "@/lib/seo";

const FAQ = [
  { q: "Are all calculators free to use?", a: "Yes. Every tool on Smart Calculator Hub is 100% free — no signup, no download." },
  { q: "How accurate are the results?", a: "All calculators use standard formulas and live data where relevant. Currency conversions use real-time exchange rates." },
  { q: "Do you store my inputs?", a: "No. All calculations happen in your browser. We don't store personal data or your inputs." },
  { q: "Can I use these on mobile?", a: "Absolutely. The site is mobile-first and works perfectly on phones, tablets and desktops." },
  { q: "Will you add more calculators?", a: "Yes — we plan to add dozens more, from GST and SIP to BMI and mortgage tools." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: buildMeta({
      title: `${SITE_NAME} — Free EMI, Area, Unit & Currency Calculators`,
      description: "Free, fast and accurate online calculators — EMI, Area Converter, Unit Converter and live Currency Converter. Mobile-friendly and privacy-first.",
      path: "/",
    }),
    links: canonicalLink("/"),
    scripts: jsonLdScript({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    }),
  }),
  component: HomePage,
});

function HomePage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CALCULATORS;
    return CALCULATORS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.short.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <PageShell>
      {/* Hero */}
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 md:py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" /> New — Live currency exchange rates
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
            Every calculator you need, in one clean place.
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Fast, accurate and beautifully designed. Convert units, plan loan EMIs and check live currency rates — all free.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 mx-auto max-w-xl relative"
            role="search"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search calculators (EMI, area, currency…)"
              aria-label="Search calculators"
              className="w-full h-14 rounded-2xl border border-border bg-card pl-12 pr-4 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </form>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
            {["EMI", "Currency", "Area", "Length", "Weight", "Temperature"].map((t) => (
              <button
                key={t}
                onClick={() => setQuery(t)}
                className="rounded-full border border-border bg-background px-3 py-1 hover:border-primary hover:text-primary"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Calculators grid */}
      <section id="calculators" className="mx-auto max-w-7xl px-4 md:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Popular calculators</h2>
            <p className="text-muted-foreground mt-1">Handpicked tools for everyday use.</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.slug}
                href={c.path}
                className="card-lift group rounded-2xl border border-border bg-card p-6 flex flex-col"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{c.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            );
          })}
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground py-10">No calculators match "{query}".</p>
          )}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 grid gap-8 md:grid-cols-3">
          {[
            { icon: Zap, title: "Lightning fast", body: "Calculations happen instantly in your browser — no waiting, no reloads." },
            { icon: ShieldCheck, title: "Private by default", body: "Your inputs never leave your device. We don't track individual calculations." },
            { icon: Smartphone, title: "Works everywhere", body: "Mobile-first design that looks and feels great on any screen size." },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl bg-card border border-border p-6">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 md:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center">Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
          {FAQ.map((f) => (
            <details key={f.q} className="group p-5 open:bg-secondary/30">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                {f.q}
                <span className="ml-4 text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
