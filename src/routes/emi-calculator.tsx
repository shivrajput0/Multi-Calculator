import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { PageShell } from "@/components/PageShell";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { buildMeta, canonicalLink, jsonLdScript, breadcrumbSchema } from "@/lib/seo";
import { getCalculator } from "@/lib/calculators";

const meta = getCalculator("emi-calculator")!;

export const Route = createFileRoute("/emi-calculator")({
  head: () => ({
    meta: buildMeta({
      title: `${meta.name} — Calculate Loan EMI Online`,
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
  component: EmiPage,
});

function formatMoney(n: number) {
  if (!isFinite(n)) return "0";
  return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

function EmiPage() {
  const [amount, setAmount] = useState(1_000_000);
  const [rate, setRate] = useState(9);
  const [tenure, setTenure] = useState(20);
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");

  const { emi, totalInterest, totalPayment, months } = useMemo(() => {
    const months = tenureUnit === "years" ? tenure * 12 : tenure;
    const r = rate / 12 / 100;
    const emi = r === 0 ? amount / months : (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;
    return { emi, totalInterest, totalPayment, months };
  }, [amount, rate, tenure, tenureUnit]);

  const chartData = [
    { name: "Principal", value: amount },
    { name: "Interest", value: Math.max(totalInterest, 0) },
  ];
  const COLORS = ["oklch(0.55 0.19 255)", "oklch(0.75 0.15 60)"];

  return (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: meta.name, href: meta.path }]}>
      <CalculatorLayout
        title="EMI Calculator"
        subtitle="Plan your loan repayments. Enter the amount, interest rate and tenure to see your monthly EMI and total payment."
        info={
          <div className="rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground space-y-3">
            <h2 className="text-base font-semibold text-foreground">About the EMI formula</h2>
            <p>
              EMI = [P × R × (1+R)<sup>N</sup>] / [(1+R)<sup>N</sup> − 1], where P is the principal, R is the monthly interest rate and N is the number of monthly instalments.
            </p>
            <p>Use this tool for home loans, car loans, personal loans or any fixed-rate installment loan.</p>
          </div>
        }
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-6">
            <Field label="Loan amount" value={amount} onChange={setAmount} min={1000} max={100_000_000} step={1000} suffix="" prefix="₹ / $" />
            <Field label="Interest rate (annual %)" value={rate} onChange={setRate} min={0.1} max={30} step={0.1} suffix="%" decimals={1} />
            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Loan tenure</label>
                <div className="inline-flex rounded-lg border border-border p-0.5 text-xs">
                  {(["years", "months"] as const).map((u) => (
                    <button
                      key={u}
                      onClick={() => setTenureUnit(u)}
                      className={
                        "px-3 py-1 rounded-md capitalize " +
                        (tenureUnit === u ? "bg-primary text-primary-foreground" : "text-muted-foreground")
                      }
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="number"
                value={tenure}
                min={1}
                max={tenureUnit === "years" ? 40 : 480}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="mt-2 w-full h-11 rounded-lg border border-input bg-background px-3"
              />
              <input
                type="range"
                min={1}
                max={tenureUnit === "years" ? 40 : 480}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="mt-3 w-full accent-[oklch(0.55_0.19_255)]"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="grid grid-cols-3 gap-3 text-center">
              <Stat label="Monthly EMI" value={formatMoney(emi)} accent />
              <Stat label="Total Interest" value={formatMoney(totalInterest)} />
              <Stat label="Total Payment" value={formatMoney(totalPayment)} />
            </div>
            <div className="mt-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} innerRadius={55} outerRadius={90} paddingAngle={2} dataKey="value">
                    {chartData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip formatter={(v: number) => formatMoney(v)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-muted-foreground text-center">Based on {months} monthly instalments at {rate}% p.a.</p>
          </div>
        </div>
      </CalculatorLayout>
    </PageShell>
  );
}

function Field({
  label, value, onChange, min, max, step, prefix, suffix, decimals = 0,
}: {
  label: string; value: number; onChange: (v: number) => void;
  min: number; max: number; step: number; prefix?: string; suffix?: string; decimals?: number;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium">{label}</label>
        <span className="text-xs text-muted-foreground">{prefix} {value.toFixed(decimals)} {suffix}</span>
      </div>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full h-11 rounded-lg border border-input bg-background px-3"
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[oklch(0.55_0.19_255)]"
      />
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={"rounded-xl p-4 " + (accent ? "bg-primary text-primary-foreground" : "bg-secondary")}>
      <p className={"text-xs " + (accent ? "opacity-90" : "text-muted-foreground")}>{label}</p>
      <p className="mt-1 text-lg md:text-xl font-bold tabular-nums">{value}</p>
    </div>
  );
}
