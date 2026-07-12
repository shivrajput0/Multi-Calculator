import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { AdSlot } from "./AdSlot";

interface PageShellProps {
  children: ReactNode;
  breadcrumbs?: { name: string; href: string }[];
}

export function PageShell({ children, breadcrumbs }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 md:px-6 pt-4">
          <AdSlot slot="header" />
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mt-4 text-sm text-muted-foreground">
              <ol className="flex flex-wrap gap-1">
                {breadcrumbs.map((b, i) => (
                  <li key={b.href} className="flex items-center gap-1">
                    {i > 0 && <span className="opacity-50">/</span>}
                    <a href={b.href} className="hover:text-primary">{b.name}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
        {children}
        <div className="mx-auto max-w-7xl px-4 md:px-6 mt-10">
          <AdSlot slot="footer" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
