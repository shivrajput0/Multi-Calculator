import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { buildMeta, canonicalLink, jsonLdScript, breadcrumbSchema } from "@/lib/seo";
import { getCalculator } from "@/lib/calculators";

const meta = getCalculator("area-converter")!;

// Conversion factors to square meters
const UNITS: Record<string, { label: string; toM2: number }> = {
  m2: { label: "Square Meter (m²)", toM2: 1 },
  ft2: { label: "Square Feet (ft²)", toM2: 0.09290304 },
  yd2: { label: "Square Yard (yd²)", toM2: 0.83612736 },
  acre: { label: "Acre", toM2: 4046.8564224 },
  ha: { label: "Hectare", toM2: 10000 },
  bigha: { label: "Bigha (standard, 2,990 sq yd)", toM2: 2500 },
  gaj: { label: "Gaj (= 1 sq yd)", toM2: 0.83612736 },
};

export const Route = createFileRoute("/area-converter")({
  head: () => ({
    meta: buildMeta({
      title: `${meta.name} — Convert Sqft, Sqm, Acre, Hectare, Bigha`,
      description: meta.description,
      path: meta.path,
    }),
    links: canonicalLink(meta.path),
    scripts: jsonLdScript(
      breadcrumbSchema([
        { name: "Home", href: "/" },
        { name: meta.name, href: meta.path },
      ]),
    ),
  }),
  component: AreaPage,
});

function AreaPage() {
  const [value, setValue] = useState(1);
  const [from, setFrom] = useState("m2");
  const [to, setTo] = useState("ft2");

  const result = useMemo(() => {
    const m2 = value * UNITS[from].toM2;
    return m2 / UNITS[to].toM2;
  }, [value, from, to]);

  const swap = () => { setFrom(to); setTo(from); };

  return (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: meta.name, href: meta.path }]}>
      <CalculatorLayout
        title="Area Converter"
        subtitle="Convert instantly between metric and traditional area units — including Bigha and Gaj."
      >
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] items-end">
            <div>
              <label className="text-sm font-medium">From</label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="mt-2 w-full h-12 rounded-lg border border-input bg-background px-3 text-lg"
              />
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="mt-2 w-full h-11 rounded-lg border border-input bg-background px-3"
              >
                {Object.entries(UNITS).map(([k, u]) => <option key={k} value={k}>{u.label}</option>)}
              </select>
            </div>
            <button
              onClick={swap}
              aria-label="Swap units"
              className="mx-auto md:mb-16 grid h-11 w-11 place-items-center rounded-full border border-border bg-background hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ArrowRightLeft className="h-4 w-4" />
            </button>
            <div>
              <label className="text-sm font-medium">To</label>
              <div className="mt-2 h-12 rounded-lg border border-input bg-secondary px-3 flex items-center text-lg font-semibold tabular-nums">
                {result.toLocaleString(undefined, { maximumFractionDigits: 6 })}
              </div>
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="mt-2 w-full h-11 rounded-lg border border-input bg-background px-3"
              >
                {Object.entries(UNITS).map(([k, u]) => <option key={k} value={k}>{u.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-semibold mb-3">Quick reference from {value} {UNITS[from].label}</h2>
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {Object.entries(UNITS).filter(([k]) => k !== from).map(([k, u]) => {
              const v = (value * UNITS[from].toM2) / u.toM2;
              return (
                <div key={k} className="flex justify-between border-b border-border py-2">
                  <span className="text-muted-foreground">{u.label}</span>
                  <span className="font-medium tabular-nums">{v.toLocaleString(undefined, { maximumFractionDigits: 6 })}</span>
                </div>
              );
            })}
          </div>
        </div>
      </CalculatorLayout>
    </PageShell>
  );
}
