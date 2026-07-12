import { Calculator, Ruler, Scale, DollarSign, type LucideIcon } from "lucide-react";

export interface CalculatorMeta {
  slug: string;
  path: string;
  name: string;
  short: string;
  description: string;
  keywords: string[];
  icon: LucideIcon;
  category: string;
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: "emi-calculator",
    path: "/emi-calculator",
    name: "EMI Calculator",
    short: "Estimate monthly loan payments",
    description:
      "Calculate your Equated Monthly Installment (EMI) for home, car and personal loans. See total interest, total payment and an amortization breakdown.",
    keywords: ["EMI calculator", "loan calculator", "home loan EMI", "car loan EMI"],
    icon: Calculator,
    category: "Finance",
  },
  {
    slug: "area-converter",
    path: "/area-converter",
    name: "Area Converter",
    short: "Convert between area units",
    description:
      "Convert Square Meter, Square Feet, Square Yard, Acre, Hectare, Bigha and Gaj instantly with high precision.",
    keywords: ["area converter", "sqft to sqm", "acre to hectare", "bigha to sqft"],
    icon: Ruler,
    category: "Converters",
  },
  {
    slug: "unit-converter",
    path: "/unit-converter",
    name: "Unit Converter",
    short: "Length, weight, temperature and more",
    description:
      "A universal unit converter with categories for Length, Weight, Temperature, Speed, Time, Volume, Pressure and Energy.",
    keywords: ["unit converter", "length converter", "weight converter", "temperature converter"],
    icon: Scale,
    category: "Converters",
  },
  {
    slug: "currency-converter",
    path: "/currency-converter",
    name: "Currency Converter",
    short: "Live foreign exchange rates",
    description:
      "Convert currencies with live exchange rates. Supports 150+ currencies with instant swap and a searchable currency picker.",
    keywords: ["currency converter", "exchange rate", "USD to INR", "forex converter"],
    icon: DollarSign,
    category: "Finance",
  },
];

export function getCalculator(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}
