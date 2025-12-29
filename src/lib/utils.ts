import { FormData, ROIResults, ChartDataPoint, ComparisonData } from "./types";
import { SEO_PACKAGES } from "./constants";

/**
 * Format number to Indonesian Rupiah currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format number with thousand separators
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(num));
}

/**
 * Format percentage
 */
export function formatPercentage(num: number, decimals: number = 0): string {
  return `${num.toFixed(decimals)}%`;
}

/**
 * Get monthly investment based on selected package
 */
export function getMonthlyInvestment(formData: FormData): number {
  if (formData.selectedPackage === "custom") {
    return formData.customInvestment;
  }
  const pkg = SEO_PACKAGES.find((p) => p.id === formData.selectedPackage);
  return pkg?.price || 0;
}

/**
 * Calculate ROI based on form data
 */
export function calculateROI(formData: FormData): ROIResults {
  const monthlyInvestment = getMonthlyInvestment(formData);

  // Current state
  const currentVisitors = formData.currentTraffic;
  const currentConversions = currentVisitors * (formData.conversionRate / 100);
  const currentRevenue = currentConversions * formData.averageOrderValue;

  // Projected with SEO
  const projectedVisitors =
    currentVisitors * (1 + formData.targetGrowth / 100);
  const projectedConversions =
    projectedVisitors * (formData.conversionRate / 100);
  const projectedRevenue = projectedConversions * formData.averageOrderValue;

  // ROI Calculation
  const revenueIncrease = projectedRevenue - currentRevenue;
  const totalInvestment = monthlyInvestment * formData.timeframe;
  const netProfit = revenueIncrease * formData.timeframe - totalInvestment;
  const roiPercentage =
    totalInvestment > 0 ? (netProfit / totalInvestment) * 100 : 0;
  const roiMultiple =
    totalInvestment > 0
      ? (revenueIncrease * formData.timeframe) / totalInvestment
      : 0;

  return {
    currentVisitors,
    currentConversions,
    currentRevenue,
    projectedVisitors,
    projectedConversions,
    projectedRevenue,
    revenueIncrease,
    totalInvestment,
    netProfit,
    roiPercentage,
    roiMultiple,
    monthlyInvestment,
    timeframeMonths: formData.timeframe,
    targetGrowthPercent: formData.targetGrowth,
  };
}

/**
 * Generate chart data for revenue projection over time
 */
export function generateChartData(
  formData: FormData,
  results: ROIResults
): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
  const months = formData.timeframe;

  for (let i = 0; i <= months; i++) {
    const progress = i / months;
    // Assume gradual growth with S-curve pattern
    const growthFactor = 1 + (formData.targetGrowth / 100) * easeInOutCubic(progress);
    const projectedMonthlyRevenue = results.currentRevenue * growthFactor;

    data.push({
      month: `Bulan ${i}`,
      current: results.currentRevenue,
      projected: projectedMonthlyRevenue,
    });
  }

  return data;
}

/**
 * Easing function for smooth growth curve
 */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Generate comparison data for the breakdown table
 */
export function generateComparisonData(results: ROIResults): ComparisonData[] {
  const trafficChange =
    ((results.projectedVisitors - results.currentVisitors) /
      results.currentVisitors) *
    100;
  const conversionChange =
    ((results.projectedConversions - results.currentConversions) /
      results.currentConversions) *
    100;
  const revenueChange =
    ((results.projectedRevenue - results.currentRevenue) /
      results.currentRevenue) *
    100;

  return [
    {
      metric: "Traffic Bulanan",
      current: formatNumber(results.currentVisitors),
      projected: formatNumber(results.projectedVisitors),
      change: `+${formatPercentage(trafficChange)}`,
    },
    {
      metric: "Konversi",
      current: formatNumber(results.currentConversions),
      projected: formatNumber(results.projectedConversions),
      change: `+${formatPercentage(conversionChange)}`,
    },
    {
      metric: "Revenue Bulanan",
      current: formatCurrency(results.currentRevenue),
      projected: formatCurrency(results.projectedRevenue),
      change: `+${formatPercentage(revenueChange)}`,
    },
  ];
}

/**
 * Generate WhatsApp message for consultation
 */
export function generateWhatsAppMessage(
  formData: FormData,
  results: ROIResults
): string {
  const message = `Halo Creativism! 👋

Saya tertarik dengan layanan SEO setelah menggunakan ROI Calculator.

📊 *Hasil Proyeksi Saya:*
• Traffic saat ini: ${formatNumber(results.currentVisitors)}/bulan
• Target pertumbuhan: +${results.targetGrowthPercent}%
• Proyeksi ROI: ${results.roiMultiple.toFixed(1)}x

💰 *Potensi Keuntungan:*
• Revenue increase: ${formatCurrency(results.revenueIncrease)}/bulan
• Net profit (${results.timeframeMonths} bulan): ${formatCurrency(results.netProfit)}

${formData.company ? `Perusahaan: ${formData.company}` : ""}
${formData.name ? `Nama: ${formData.name}` : ""}

Mohon info lebih lanjut tentang paket SEO yang sesuai. Terima kasih! 🙏`;

  return encodeURIComponent(message);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number (Indonesian format)
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,10}$/;
  return phone === "" || phoneRegex.test(phone.replace(/[\s-]/g, ""));
}
