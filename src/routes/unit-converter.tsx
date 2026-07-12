import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { buildMeta, canonicalLink, jsonLdScript, breadcrumbSchema } from "@/lib/seo";
import { getCalculator } from "@/lib/calculators";

const meta = getCalculator("unit-converter")!;

type Unit = { label: string; toBase: number };
type Category = { label: string; units: Record<string, Unit>; base: string };

const CATEGORIES: Record<string, Category> = {
  length: {
    label: "Length", base: "m",
    units: {
      mm: { label: "Millimeter", toBase: 0.001 },
      cm: { label: "Centimeter", toBase: 0.01 },
      m: { label: "Meter", toBase: 1 },
      km: { label: "Kilometer", toBase: 1000 },
      in: { label: "Inch", toBase: 0.0254 },
      ft: { label: "Foot", toBase: 0.3048 },
      yd: { label: "Yard", toBase: 0.9144 },
      mi: { label: "Mile", toBase: 1609.344 },
    },
  },
  weight: {
    label: "Weight", base: "kg",
    units: {
      mg: { label: "Milligram", toBase: 0.000001 },
      g: { label: "Gram", toBase: 0.001 },
      kg: { label: "Kilogram", toBase: 1 },
      t: { label: "Tonne", toBase: 1000 },
      oz: { label: "Ounce", toBase: 0.02834952 },
      lb: { label: "Pound", toBase: 0.45359237 },
    },
  },
  speed: {
    label: "Speed", base: "mps",
    units: {
      mps: { label: "m/s", toBase: 1 },
      kmh: { label: "km/h", toBase: 1 / 3.6 },
      mph: { label: "mph", toBase: 0.44704 },
      knot: { label: "Knot", toBase: 0.514444 },
    },
  },
  time: {
    label: "Time", base: "s",
    units: {
      ms: { label: "Millisecond", toBase: 0.001 },
      s: { label: "Second", toBase: 1 },
      min: { label: "Minute", toBase: 60 },
      h: { label: "Hour", toBase: 3600 },
      d: { label: "Day", toBase: 86400 },
      wk: { label: "Week", toBase: 604800 },
    },
  },
  volume: {
    label: "Volume", base: "l",
    units: {
      ml: { label: "Milliliter", toBase: 0.001 },
      l: { label: "Liter", toBase: 1 },
      m3: { label: "Cubic meter", toBase: 1000 },
      gal: { label: "US Gallon", toBase: 3.78541 },
      qt: { label: "US Quart", toBase: 0.946353 },
      cup: { label: "US Cup", toBase: 0.24 },
    },
  },
  pressure: {
    label: "Pressure", base: "pa",
    units: {
      pa: { label: "Pascal", toBase: 1 },
      kpa: { label: "Kilopascal", toBase: 1000 },
      bar: { label: "Bar", toBase: 100000 },
      psi: { label: "PSI", toBase: 6894.76 },
      atm: { label: "Atmosphere", toBase: 101325 },
    },
  },
  energy: {
    label: "Energy", base: "j",
    units: {
      j: { label: "Joule", toBase: 1 },
      kj: { label: "Kilojoule", toBase: 1000 },
      cal: { label: "Calorie", toBase: 4.184 },
      kcal: { label: "Kilocalorie", toBase: 4184 },
      wh: { label: "Watt-hour", toBase: 3600 },
      kwh: { label: "Kilowatt-hour", toBase: 3_600_000 },
    },
  },
  temperature: { label: "Temperature", base: "c", units: { c: { label: "Celsius", toBase: 1 }, f: { label: "Fahrenheit", toBase: 1 }, k: { label: "Kelvin", toBase: 1 } } },
};

function convertTemp(v: number, from: string, to: string) {
  let c = v;
  if (from === "f") c = (v - 32) * (5 / 9);
  else if (from === "k") c = v - 273.15;
  if (to === "c") return c;
  if (to === "f") return c * 9 / 5 + 32;
  return c + 273.15;
}

export const Route = createFileRoute("/unit-converter")({
  head: () => ({
    meta: buildMeta({
      title: `${meta.name} — Length, Weight, Temperature & More`,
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
  component: UnitPage,
});

function UnitPage() {
  const [cat, setCat] = useState<keyof typeof CATEGORIES>("length");
  const category = CATEGORIES[cat];
  const unitKeys = Object.keys(category.units);
  const [from, setFrom] = useState(unitKeys[0]);
  const [to, setTo] = useState(unitKeys[1] ?? unitKeys[0]);
  const [value, setValue] = useState(1);

  // Reset units when category changes
  const handleCat = (k: keyof typeof CATEGORIES) => {
    setCat(k);
    const keys = Object.keys(CATEGORIES[k].units);
    setFrom(keys[0]);
    setTo(keys[1] ?? keys[0]);
  };

  const result = useMemo(() => {
    if (cat === "temperature") return convertTemp(value, from, to);
    const base = value * category.units[from].toBase;
    return base / category.units[to].toBase;
  }, [value, from, to, cat, category]);

  return (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: meta.name, href: meta.path }]}>
      <CalculatorLayout
        title="Unit Converter"
        subtitle="A universal converter for the units you use every day."
      >
        <div className="flex flex-wrap gap-2">
          {Object.entries(CATEGORIES).map(([k, c]) => (
            <button
              key={k}
              onClick={() => handleCat(k as keyof typeof CATEGORIES)}
              className={
                "rounded-full border px-4 py-2 text-sm transition-colors " +
                (cat === k
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background border-border hover:border-primary hover:text-primary")
              }
            >
              {c.label}
            </button>
          ))}
        </div>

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
              <select value={from} onChange={(e) => setFrom(e.target.value)} className="mt-2 w-full h-11 rounded-lg border border-input bg-background px-3">
                {unitKeys.map((k) => <option key={k} value={k}>{category.units[k].label}</option>)}
              </select>
            </div>
            <button
              onClick={() => { setFrom(to); setTo(from); }}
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
              <select value={to} onChange={(e) => setTo(e.target.value)} className="mt-2 w-full h-11 rounded-lg border border-input bg-background px-3">
                {unitKeys.map((k) => <option key={k} value={k}>{category.units[k].label}</option>)}
              </select>
            </div>
          </div>
        </div>
      </CalculatorLayout>
    </PageShell>
  );
}
