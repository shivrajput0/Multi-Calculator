import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Calculator } from "lucide-react";
import { CALCULATORS } from "@/lib/calculators";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/#calculators", label: "Calculators" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Calculator className="h-5 w-5" />
          </span>
          <span>Smart Calculator Hub</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <a
              key={n.to}
              href={n.to}
              className="px-3 py-2 text-sm font-medium text-muted-foreground rounded-md hover:text-foreground hover:bg-secondary transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <button
          className="md:hidden p-2 rounded-md hover:bg-secondary"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div className={cn("md:hidden overflow-hidden transition-[max-height]", open ? "max-h-96" : "max-h-0")}>
        <div className="px-4 pb-4 pt-2 space-y-1 border-t border-border/70">
          {NAV.map((n) => (
            <a
              key={n.to}
              href={n.to}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-secondary"
            >
              {n.label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-border/60">
            <p className="px-3 pb-1 text-xs uppercase tracking-wider text-muted-foreground">Calculators</p>
            {CALCULATORS.map((c) => (
              <a
                key={c.slug}
                href={c.path}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 rounded-md text-sm text-foreground hover:bg-secondary"
              >
                {c.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
