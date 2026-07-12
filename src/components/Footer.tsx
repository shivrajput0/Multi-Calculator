import { Calculator, Github, Twitter, Facebook } from "lucide-react";
import { CALCULATORS } from "@/lib/calculators";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-display font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Calculator className="h-4 w-4" />
            </span>
            Smart Calculator Hub
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            Fast, accurate and free online calculators and converters — built for everyone.
          </p>
          <div className="flex gap-3 pt-2 text-muted-foreground">
            <a href="#" aria-label="Twitter" className="hover:text-primary"><Twitter className="h-4 w-4" /></a>
            <a href="#" aria-label="Facebook" className="hover:text-primary"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="GitHub" className="hover:text-primary"><Github className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Calculators</h4>
          <ul className="space-y-2 text-sm">
            {CALCULATORS.map((c) => (
              <li key={c.slug}><a className="text-muted-foreground hover:text-primary" href={c.path}>{c.name}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="text-muted-foreground hover:text-primary">About Us</a></li>
            <li><a href="/contact" className="text-muted-foreground hover:text-primary">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/privacy-policy" className="text-muted-foreground hover:text-primary">Privacy Policy</a></li>
            <li><a href="/terms" className="text-muted-foreground hover:text-primary">Terms & Conditions</a></li>
            <li><a href="/disclaimer" className="text-muted-foreground hover:text-primary">Disclaimer</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-4 text-xs text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-2">
          <p>© {year} Smart Calculator Hub. All rights reserved.</p>
          <p>Made with care for accuracy and speed.</p>
        </div>
      </div>
    </footer>
  );
}
