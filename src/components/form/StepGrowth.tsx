"use client";

import { motion } from "framer-motion";
import { Target, Calendar, TrendingUp } from "lucide-react";
import { FormData } from "@/lib/types";
import { GROWTH_OPTIONS, TIMEFRAME_OPTIONS } from "@/lib/constants";
import { formatNumber } from "@/lib/utils";

interface StepGrowthProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

export default function StepGrowth({
  formData,
  updateFormData,
}: StepGrowthProps) {
  const projectedTraffic =
    formData.currentTraffic * (1 + formData.targetGrowth / 100);

  // Calculate slider position percentage
  const sliderIndex = GROWTH_OPTIONS.findIndex(
    (opt) => opt.value === formData.targetGrowth
  );
  const sliderPercent = (sliderIndex / (GROWTH_OPTIONS.length - 1)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-100 rounded-full mb-4">
          <Target className="w-8 h-8 text-gold" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Target Pertumbuhan</h2>
        <p className="text-gray-600 mt-2">
          Tentukan target kenaikan traffic yang ingin dicapai
        </p>
      </div>

      <div className="space-y-8 max-w-md mx-auto">
        {/* Growth Target Slider */}
        <div>
          <label className="label flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-gold" />
            Target Kenaikan Traffic
          </label>

          {/* Custom Slider */}
          <div className="relative pt-2 pb-8">
            <input
              type="range"
              min={0}
              max={GROWTH_OPTIONS.length - 1}
              value={sliderIndex}
              onChange={(e) =>
                updateFormData({
                  targetGrowth: GROWTH_OPTIONS[parseInt(e.target.value)].value,
                })
              }
              className="w-full"
              style={
                {
                  "--value": `${sliderPercent}%`,
                } as React.CSSProperties
              }
            />

            {/* Slider Labels */}
            <div className="flex justify-between mt-2">
              {GROWTH_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateFormData({ targetGrowth: option.value })}
                  className={`text-sm transition-all ${
                    formData.targetGrowth === option.value
                      ? "text-primary font-bold scale-110"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Current Selection Display */}
          <motion.div
            key={formData.targetGrowth}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center bg-primary-50 rounded-lg p-4"
          >
            <p className="text-sm text-gray-600">Target Kenaikan</p>
            <p className="text-4xl font-bold text-primary">
              +{formData.targetGrowth}%
            </p>
          </motion.div>
        </div>

        {/* Timeframe Selection */}
        <div>
          <label className="label flex items-center gap-2">
            <Calendar size={16} className="text-gold" />
            Timeframe
          </label>
          <div className="grid grid-cols-2 gap-3">
            {TIMEFRAME_OPTIONS.map((option) => (
              <motion.button
                key={option.value}
                type="button"
                onClick={() =>
                  updateFormData({ timeframe: option.value as 6 | 12 })
                }
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  formData.timeframe === option.value
                    ? "border-primary bg-primary-50 text-primary"
                    : "border-gray-200 hover:border-primary-200"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="font-medium">{option.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Projection Preview */}
        <motion.div
          className="bg-gradient-to-r from-gold-50 to-amber-50 rounded-lg p-5 border border-gold-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide mb-3">
            Proyeksi Traffic
          </h4>
          <div className="flex items-center justify-between">
            <div className="text-center">
              <p className="text-xs text-gray-500">Saat Ini</p>
              <p className="text-lg font-bold text-gray-800">
                {formatNumber(formData.currentTraffic)}
              </p>
            </div>
            <div className="flex-1 px-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-gold"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500">Proyeksi</p>
              <p className="text-lg font-bold text-gold">
                {formatNumber(projectedTraffic)}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3 text-center">
            Dalam {formData.timeframe} bulan dengan strategi SEO yang tepat
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
