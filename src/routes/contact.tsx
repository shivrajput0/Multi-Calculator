import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { buildMeta, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: buildMeta({
      title: "Contact Us",
      description: "Get in touch with Smart Calculator Hub — feedback, feature requests or partnership enquiries.",
      path: "/contact",
    }),
    links: canonicalLink("/contact"),
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]}>
      <section className="mx-auto max-w-5xl px-4 md:px-6 py-12 grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold">Contact us</h1>
          <p className="text-muted-foreground">
            Have a question or a calculator you'd like us to build? We'd love to hear from you.
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" /> hello@smartcalculatorhub.com</li>
            <li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-primary" /> Typical reply within 24 hours</li>
          </ul>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-2xl border border-border bg-card p-6 space-y-4"
        >
          <div>
            <label className="text-sm font-medium" htmlFor="name">Name</label>
            <input id="name" required className="mt-1 w-full h-11 rounded-lg border border-input bg-background px-3" />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="email">Email</label>
            <input id="email" type="email" required className="mt-1 w-full h-11 rounded-lg border border-input bg-background px-3" />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="msg">Message</label>
            <textarea id="msg" required rows={5} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2" />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            <Send className="h-4 w-4" /> Send message
          </button>
          {sent && <p className="text-sm text-primary">Thanks — your message has been noted.</p>}
        </form>
      </section>
    </PageShell>
  );
}
