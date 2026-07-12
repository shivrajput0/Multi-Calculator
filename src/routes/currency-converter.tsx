import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRightLeft, Search, RefreshCw } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { buildMeta, canonicalLink, jsonLdScript, breadcrumbSchema } from "@/lib/seo";
import { getCalculator } from "@/lib/calculators";

const meta = getCalculator("currency-converter")!;

const POPULAR = ["USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD", "CHF", "CNY", "SGD"];

const CURRENCY_NAMES: Record<string, string> = {
  USD: "United States Dollar", EUR: "Euro", GBP: "British Pound", INR: "Indian Rupee",
  JPY: "Japanese Yen", AUD: "Australian Dollar", CAD: "Canadian Dollar", CHF: "Swiss Franc",
  CNY: "Chinese Yuan", SGD: "Singapore Dollar", HKD: "Hong Kong Dollar", NZD: "New Zealand Dollar",
  SEK: "Swedish Krona", KRW: "South Korean Won", MXN: "Mexican Peso", BRL: "Brazilian Real",
  ZAR: "South African Rand", AED: "UAE Dirham", SAR: "Saudi Riyal", TRY: "Turkish Lira",
  RUB: "Russian Ruble", THB: "Thai Baht", IDR: "Indonesian Rupiah", MYR: "Malaysian Ringgit",
  PHP: "Philippine Peso", PKR: "Pakistani Rupee", BDT: "Bangladeshi Taka", NOK: "Norwegian Krone",
  DKK: "Danish Krone", PLN: "Polish Zloty",
};

interface RateResponse {
  result: string;
  base_code: string;
  time_last_update_utc: string;
  rates: Record<string, number>;
}

async function fetchRates(base: string): Promise<RateResponse> {
  const res = await fetch(`https://open.er-api.com/v6/latest/${base}`);
  if (!res.ok) throw new Error("Failed to fetch exchange rates");
  return res.json();
}

export const Route = createFileRoute("/currency-converter")({
  head: () => ({
    meta: buildMeta({
      title: `${meta.name} — Live Foreign Exchange Rates`,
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
  component: CurrencyPage,
});

function CurrencyPage() {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [amount, setAmount] = useState(100);
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ["fx", from],
    queryFn: () => fetchRates(from),
    staleTime: 5 * 60 * 1000,
  });

  const rate = data?.rates?.[to];
  const converted = useMemo(() => (rate ? amount * rate : 0), [amount, rate]);

  const allCurrencies = useMemo(() => {
    const codes = Object.keys(data?.rates ?? {}).sort();
    if (!search) return codes;
    const q = search.toUpperCase();
    return codes.filter((c) => c.includes(q) || (CURRENCY_NAMES[c] ?? "").toUpperCase().includes(q));
  }, [data, search]);

  return (
    <PageShell breadcrumbs={[{ name: "Home", href: "/" }, { name: meta.name, href: meta.path }]}>
      <CalculatorLayout
        title="Currency Converter"
        subtitle="Live foreign exchange rates for 150+ currencies. Convert instantly and swap with a single click."
      >
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] items-end">
            <div>
              <label className="text-sm font-medium">Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-2 w-full h-12 rounded-lg border border-input bg-background px-3 text-lg"
              />
              <select value={from} onChange={(e) => setFrom(e.target.value)} className="mt-2 w-full h-11 rounded-lg border border-input bg-background px-3">
                {(data ? Object.keys(data.rates) : POPULAR).sort().map((c) => (
                  <option key={c} value={c}>{c} — {CURRENCY_NAMES[c] ?? c}</option>
                ))}
              </select>
            </div>
            <button
              onClick={() => { setFrom(to); setTo(from); }}
              aria-label="Swap currencies"
              className="mx-auto md:mb-16 grid h-11 w-11 place-items-center rounded-full border border-border bg-background hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ArrowRightLeft className="h-4 w-4" />
            </button>
            <div>
              <label className="text-sm font-medium">Converted</label>
              <div className="mt-2 h-12 rounded-lg border border-input bg-secondary px-3 flex items-center text-lg font-semibold tabular-nums">
                {isLoading ? "…" : isError ? "—" : converted.toLocaleString(undefined, { maximumFractionDigits: 4 })}
              </div>
              <select value={to} onChange={(e) => setTo(e.target.value)} className="mt-2 w-full h-11 rounded-lg border border-input bg-background px-3">
                {(data ? Object.keys(data.rates) : POPULAR).sort().map((c) => (
                  <option key={c} value={c}>{c} — {CURRENCY_NAMES[c] ?? c}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <p>
              {rate ? `1 ${from} = ${rate.toLocaleString(undefined, { maximumFractionDigits: 6 })} ${to}` : "Fetching live rates…"}
            </p>
            <div className="flex items-center gap-3">
              {data?.time_last_update_utc && <span>Updated {new Date(data.time_last_update_utc).toLocaleString()}</span>}
              <button
                onClick={() => refetch()}
                className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 hover:border-primary hover:text-primary"
              >
                <RefreshCw className={"h-3 w-3 " + (isFetching ? "animate-spin" : "")} /> Refresh
              </button>
            </div>
          </div>
          {isError && <p className="mt-3 text-sm text-destructive">Couldn't reach the exchange service. Please try again.</p>}
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-semibold">Popular pairs from {from}</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {POPULAR.filter((c) => c !== from).map((c) => {
              const r = data?.rates?.[c];
              return (
                <button
                  key={c}
                  onClick={() => setTo(c)}
                  className="flex justify-between border border-border rounded-lg px-4 py-2.5 text-sm hover:border-primary hover:text-primary transition-colors"
                >
                  <span>{from} → {c}</span>
                  <span className="font-medium tabular-nums">{r ? r.toLocaleString(undefined, { maximumFractionDigits: 4 }) : "—"}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">All currencies</h2>
            <div className="relative w-56">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search currency"
                className="w-full h-9 pl-8 pr-2 text-sm rounded-md border border-input bg-background"
              />
            </div>
          </div>
          <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3 max-h-72 overflow-auto text-sm">
            {allCurrencies.slice(0, 120).map((c) => (
              <button
                key={c}
                onClick={() => setTo(c)}
                className="flex justify-between rounded-md px-3 py-1.5 hover:bg-secondary text-left"
              >
                <span><span className="font-medium">{c}</span> <span className="text-muted-foreground">{CURRENCY_NAMES[c] ?? ""}</span></span>
                <span className="tabular-nums text-muted-foreground">{data?.rates[c]?.toLocaleString(undefined, { maximumFractionDigits: 4 })}</span>
              </button>
            ))}
          </div>
        </div>
      </CalculatorLayout>
    </PageShell>
  );
}
