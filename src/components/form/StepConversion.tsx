"use client";

import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Percent } from "lucide-react";
import { FormData } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface StepConversionProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

export default function StepConversion({
  formData,
  updateFormData,
}: StepConversionProps) {
  const currentConversions =
    formData.currentTraffic * (formData.conversionRate / 100);
  const currentRevenue = currentConversions * formData.averageOrderValue;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <TrendingUp className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Data Konversi</h2>
        <p className="text-gray-600 mt-2">
          Masukkan tingkat konversi dan nilai transaksi rata-rata
        </p>
      </div>

      <div className="space-y-6 max-w-md mx-auto">
        {/* Conversion Rate */}
        <div>
          <label className="label flex items-center gap-2">
            <Percent size={16} className="text-green-600" />
            Conversion Rate Saat Ini
          </label>
          <div className="relative">
            <input
              type="number"
              value={formData.conversionRate}
              onChange={(e) =>
                updateFormData({
                  conversionRate: parseFloat(e.target.value) || 0,
                })
              }
              className="input-field pr-12"
              min={0}
              max={100}
              step={0.1}
              placeholder="2"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              %
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Rata-rata e-commerce: 1-3%, B2B: 2-5%
          </p>
        </div>

        {/* Average Order Value */}
        <div>
          <label className="label flex items-center gap-2">
            <DollarSign size={16} className="text-green-600" />
            Nilai Transaksi Rata-rata
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              Rp
            </span>
            <input
              type="number"
              value={formData.averageOrderValue}
              onChange={(e) =>
                updateFormData({
                  averageOrderValue: parseInt(e.target.value) || 0,
                })
              }
              className="input-field pl-12"
              min={0}
              step={10000}
              placeholder="500000"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Nilai rata-rata per transaksi atau per lead
          </p>
        </div>

        {/* Preview Calculation */}
        <motion.div
          className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-5 border border-green-100 space-y-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
            Estimasi Bulanan Saat Ini
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500">Konversi</p>
              <p className="text-lg font-bold text-gray-800">
                {formatNumber(currentConversions)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Revenue</p>
              <p className="text-lg font-bold text-green-600">
                {formatCurrency(currentRevenue)}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 pt-2 border-t border-green-200">
            {formatNumber(formData.currentTraffic)} traffic ×{" "}
            {formData.conversionRate}% CR × {formatCurrency(formData.averageOrderValue)}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
