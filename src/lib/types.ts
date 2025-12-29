export interface FormData {
  // Step 1: Current Traffic
  currentTraffic: number;
  trafficSource: "organic" | "all";

  // Step 2: Conversion
  conversionRate: number;
  averageOrderValue: number;

  // Step 3: Growth Target
  targetGrowth: number;
  timeframe: 6 | 12;

  // Step 4: Investment
  selectedPackage: "starter" | "professional" | "business" | "custom";
  customInvestment: number;

  // Step 5: Contact
  email: string;
  name: string;
  company: string;
  whatsapp: string;
}

export interface ROIResults {
  // Current state
  currentVisitors: number;
  currentConversions: number;
  currentRevenue: number;

  // Projected with SEO
  projectedVisitors: number;
  projectedConversions: number;
  projectedRevenue: number;

  // ROI Metrics
  revenueIncrease: number;
  totalInvestment: number;
  netProfit: number;
  roiPercentage: number;
  roiMultiple: number;

  // Additional metrics
  monthlyInvestment: number;
  timeframeMonths: number;
  targetGrowthPercent: number;
}

export interface SEOPackage {
  id: "starter" | "professional" | "business" | "custom";
  name: string;
  price: number;
  description: string;
  features: string[];
}

export interface LeadData {
  timestamp: string;
  email: string;
  name: string;
  company: string;
  whatsapp: string;
  currentTraffic: number;
  conversionRate: number;
  averageOrderValue: number;
  targetGrowth: number;
  selectedPackage: string;
  projectedROI: number;
  source: string;
}

export interface ChartDataPoint {
  month: string;
  current: number;
  projected: number;
}

export interface ComparisonData {
  metric: string;
  current: number | string;
  projected: number | string;
  change: string;
}
