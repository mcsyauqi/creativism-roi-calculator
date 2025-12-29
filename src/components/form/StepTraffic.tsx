"use client";

import { motion } from "framer-motion";
import { Users, Globe, Search } from "lucide-react";
import { FormData } from "@/lib/types";
import { TRAFFIC_SOURCE_OPTIONS } from "@/lib/constants";
import { formatNumber } from "@/lib/utils";

interface StepTrafficProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

export default function StepTraffic({
  formData,
  updateFormData,
}: StepTrafficProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
          <Users className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Traffic Saat Ini</h2>
        <p className="text-gray-600 mt-2">
          Masukkan data traffic website Anda saat ini
        </p>
      </div>

      <div className="space-y-6 max-w-md mx-auto">
        {/* Traffic Input */}
        <div>
          <label className="label flex items-center gap-2">
            <Globe size={16} className="text-primary" />
            Traffic Bulanan Saat Ini
          </label>
          <div className="relative">
            <input
              type="number"
              value={formData.currentTraffic}
              onChange={(e) =>
                updateFormData({
                  currentTraffic: parseInt(e.target.value) || 0,
                })
              }
              className="input-field pr-20"
              min={0}
              placeholder="1000"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              /bulan
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Lihat di Google Analytics atau tools analytics lainnya
          </p>
        </div>

        {/* Traffic Source */}
        <div>
          <label className="label flex items-center gap-2">
            <Search size={16} className="text-primary" />
            Sumber Traffic
          </label>
          <div className="grid grid-cols-2 gap-3">
            {TRAFFIC_SOURCE_OPTIONS.map((option) => (
              <motion.button
                key={option.value}
                type="button"
                onClick={() =>
                  updateFormData({
                    trafficSource: option.value as "organic" | "all",
                  })
                }
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  formData.trafficSource === option.value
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
          <p className="text-xs text-gray-500 mt-2">
            {formData.trafficSource === "organic"
              ? "Organic traffic adalah pengunjung yang datang dari mesin pencari"
              : "Semua traffic termasuk organic, direct, referral, dan social"}
          </p>
        </div>

        {/* Preview */}
        <motion.div
          className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-4 border border-primary-100"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm text-gray-600">Traffic Anda saat ini:</p>
          <p className="text-2xl font-bold text-primary">
            {formatNumber(formData.currentTraffic)}{" "}
            <span className="text-sm font-normal text-gray-500">
              pengunjung/bulan
            </span>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
