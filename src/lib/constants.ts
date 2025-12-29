import { SEOPackage } from "./types";

export const SEO_PACKAGES: SEOPackage[] = [
  {
    id: "starter",
    name: "Starter",
    price: 3500000,
    description: "Cocok untuk bisnis yang baru memulai SEO",
    features: [
      "Audit SEO Dasar",
      "Optimasi 10 Halaman",
      "5 Keyword Target",
      "Laporan Bulanan",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: 7000000,
    description: "Untuk bisnis yang ingin pertumbuhan lebih cepat",
    features: [
      "Audit SEO Lengkap",
      "Optimasi 25 Halaman",
      "15 Keyword Target",
      "Link Building",
      "Laporan Mingguan",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: 15000000,
    description: "Solusi enterprise untuk hasil maksimal",
    features: [
      "Audit SEO Premium",
      "Optimasi Unlimited",
      "50+ Keyword Target",
      "Link Building Premium",
      "Dedicated Account Manager",
      "Laporan Real-time",
    ],
  },
  {
    id: "custom",
    name: "Custom",
    price: 0,
    description: "Sesuaikan dengan kebutuhan bisnis Anda",
    features: ["Konsultasi Gratis", "Proposal Custom", "Harga Fleksibel"],
  },
];

export const GROWTH_OPTIONS = [
  { value: 50, label: "50%" },
  { value: 100, label: "100%" },
  { value: 150, label: "150%" },
  { value: 200, label: "200%" },
  { value: 250, label: "250%" },
  { value: 300, label: "300%" },
];

export const TIMEFRAME_OPTIONS = [
  { value: 6, label: "6 Bulan" },
  { value: 12, label: "12 Bulan" },
];

export const TRAFFIC_SOURCE_OPTIONS = [
  { value: "organic", label: "Organic Traffic" },
  { value: "all", label: "All Traffic" },
];

export const DEFAULT_FORM_DATA = {
  currentTraffic: 1000,
  trafficSource: "organic" as const,
  conversionRate: 2,
  averageOrderValue: 500000,
  targetGrowth: 100,
  timeframe: 12 as const,
  selectedPackage: "professional" as const,
  customInvestment: 5000000,
  email: "",
  name: "",
  company: "",
  whatsapp: "",
};

export const WHATSAPP_NUMBER = "6281234567890"; // Replace with actual number
export const CREATIVISM_URL = "https://creativism.id";
export const LOGO_URL =
  "https://creativism.id/wp-content/smush-webp/2020/04/Icon-Logotype-Creativism-1-scaled.png.webp";
