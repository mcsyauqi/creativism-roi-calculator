"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  TrendingUp,
  Target,
  PiggyBank,
  ArrowUpRight,
  Percent,
} from "lucide-react";
import { ROIResults } from "@/lib/types";
import { formatCurrency, formatPercentage } from "@/lib/utils";
import AnimatedNumber from "../ui/AnimatedNumber";

interface SummaryCardsProps {
  results: ROIResults;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
    },
  }),
};

export default function SummaryCards({ results }: SummaryCardsProps) {
  const revenueChangePercent =
    ((results.projectedRevenue - results.currentRevenue) /
      results.currentRevenue) *
    100;

  const cards = [
    {
      title: "Revenue Bulanan Saat Ini",
      value: results.currentRevenue,
      format: formatCurrency,
      icon: DollarSign,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200",
    },
    {
      title: "Proyeksi Revenue Bulanan",
      value: results.projectedRevenue,
      format: formatCurrency,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      badge: `+${formatPercentage(revenueChangePercent)}`,
    },
    {
      title: "Kenaikan Revenue/Bulan",
      value: results.revenueIncrease,
      format: formatCurrency,
      icon: ArrowUpRight,
      color: "text-primary",
      bgColor: "bg-primary-50",
      borderColor: "border-primary-200",
    },
    {
      title: `Total Investasi (${results.timeframeMonths} bulan)`,
      value: results.totalInvestment,
      format: formatCurrency,
      icon: PiggyBank,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
    {
      title: "Net Profit",
      value: results.netProfit,
      format: formatCurrency,
      icon: Target,
      color: results.netProfit >= 0 ? "text-green-600" : "text-red-600",
      bgColor: results.netProfit >= 0 ? "bg-green-50" : "bg-red-50",
      borderColor: results.netProfit >= 0 ? "border-green-200" : "border-red-200",
    },
    {
      title: "ROI",
      value: results.roiPercentage,
      format: (v: number) => formatPercentage(v, 1),
      icon: Percent,
      color: "text-gold",
      bgColor: "bg-gold-50",
      borderColor: "border-gold-200",
      subtitle: `${results.roiMultiple.toFixed(2)}x dari investasi`,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.title}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className={`result-card ${card.bgColor} border ${card.borderColor}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-10 h-10 rounded-lg ${card.bgColor} flex items-center justify-center`}
              >
                <Icon className={`w-5 h-5 ${card.color}`} />
              </div>
              {card.badge && (
                <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                  {card.badge}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 mb-1">{card.title}</p>
            <p className={`text-xl md:text-2xl font-bold ${card.color}`}>
              <AnimatedNumber
                value={card.value}
                formatFn={card.format}
                duration={1200}
              />
            </p>
            {card.subtitle && (
              <p className="text-xs text-gray-400 mt-1">{card.subtitle}</p>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
