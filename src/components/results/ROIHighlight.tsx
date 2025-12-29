"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Award } from "lucide-react";
import { ROIResults } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import AnimatedNumber from "../ui/AnimatedNumber";

interface ROIHighlightProps {
  results: ROIResults;
}

export default function ROIHighlight({ results }: ROIHighlightProps) {
  const isPositiveROI = results.netProfit > 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
      className={`relative overflow-hidden rounded-2xl p-8 ${
        isPositiveROI
          ? "bg-gradient-to-br from-primary via-primary-600 to-primary-700"
          : "bg-gradient-to-br from-gray-700 to-gray-800"
      }`}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
        <svg viewBox="0 0 200 200" fill="currentColor" className="text-white">
          <circle cx="100" cy="100" r="80" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-10 -translate-x-1/2 translate-y-1/2">
        <svg viewBox="0 0 200 200" fill="currentColor" className="text-white">
          <circle cx="100" cy="100" r="80" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          initial={{ rotate: -10 }}
          animate={{ rotate: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center justify-center w-14 h-14 bg-white/20 rounded-xl mb-4"
        >
          {isPositiveROI ? (
            <Award className="w-7 h-7 text-gold" />
          ) : (
            <TrendingUp className="w-7 h-7 text-white" />
          )}
        </motion.div>

        {/* Main Text */}
        <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
          {isPositiveROI ? "Potensi Keuntungan Anda" : "Proyeksi Investasi"}
        </h2>

        <p className="text-white/90 text-lg leading-relaxed max-w-2xl">
          Dengan investasi{" "}
          <span className="font-bold text-gold">
            {formatCurrency(results.totalInvestment)}
          </span>{" "}
          selama{" "}
          <span className="font-bold">{results.timeframeMonths} bulan</span>,
          {isPositiveROI ? (
            <>
              {" "}
              potensi ROI Anda adalah{" "}
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="inline-flex items-center gap-1 bg-gold text-gray-900 font-bold px-3 py-1 rounded-full"
              >
                <Sparkles size={16} />
                <AnimatedNumber
                  value={results.roiMultiple}
                  formatFn={(v) => `${v.toFixed(1)}x`}
                  duration={1500}
                />
                {" "}lipat
              </motion.span>{" "}
              dari investasi!
            </>
          ) : (
            <>
              {" "}
              Anda perlu mempertimbangkan ulang target atau durasi investasi.
            </>
          )}
        </p>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/20">
          <div>
            <p className="text-white/60 text-xs">Revenue Increase/bulan</p>
            <p className="text-white font-bold text-lg">
              <AnimatedNumber
                value={results.revenueIncrease}
                formatFn={formatCurrency}
                duration={1200}
              />
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs">Total Revenue Baru</p>
            <p className="text-white font-bold text-lg">
              <AnimatedNumber
                value={results.revenueIncrease * results.timeframeMonths}
                formatFn={formatCurrency}
                duration={1200}
              />
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs">Net Profit</p>
            <p
              className={`font-bold text-lg ${
                isPositiveROI ? "text-green-300" : "text-red-300"
              }`}
            >
              <AnimatedNumber
                value={results.netProfit}
                formatFn={formatCurrency}
                duration={1200}
              />
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs">ROI Percentage</p>
            <p className="text-gold font-bold text-lg">
              <AnimatedNumber
                value={results.roiPercentage}
                formatFn={(v) => `${v.toFixed(1)}%`}
                duration={1200}
              />
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
