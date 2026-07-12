import type { ReactNode } from "react";
import { AdSlot } from "./AdSlot";

interface CalculatorLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  info?: ReactNode;
}

export function CalculatorLayout({ title, subtitle, children, info }: CalculatorLayoutProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
      <header className="mb-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-3 text-muted-foreground text-base md:text-lg">{subtitle}</p>
      </header>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-6 min-w-0">
          {children}
          <AdSlot slot="in-content" />
          {info}
        </div>
        <aside className="space-y-6">
          <AdSlot slot="sidebar" />
        </aside>
      </div>
    </section>
  );
}
