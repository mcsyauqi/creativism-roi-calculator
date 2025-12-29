"use client";

import { motion } from "framer-motion";
import { CreditCard, Check, Star } from "lucide-react";
import { FormData } from "@/lib/types";
import { SEO_PACKAGES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

interface StepInvestmentProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

export default function StepInvestment({
  formData,
  updateFormData,
}: StepInvestmentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
          <CreditCard className="w-8 h-8 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Pilih Paket SEO</h2>
        <p className="text-gray-600 mt-2">
          Tentukan investasi SEO yang sesuai dengan kebutuhan bisnis Anda
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {SEO_PACKAGES.map((pkg, index) => {
          const isSelected = formData.selectedPackage === pkg.id;
          const isPopular = pkg.id === "professional";

          return (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => updateFormData({ selectedPackage: pkg.id })}
              className={`relative cursor-pointer rounded-xl border-2 p-5 transition-all duration-300 ${
                isSelected
                  ? "border-primary bg-primary-50 shadow-lg"
                  : "border-gray-200 hover:border-primary-200 hover:shadow-md"
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 bg-gold text-white text-xs font-bold px-3 py-1 rounded-full">
                    <Star size={12} fill="currentColor" />
                    POPULER
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{pkg.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {pkg.description}
                  </p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected
                      ? "border-primary bg-primary"
                      : "border-gray-300"
                  }`}
                >
                  {isSelected && <Check size={14} className="text-white" />}
                </div>
              </div>

              <div className="mb-4">
                {pkg.id === "custom" ? (
                  <p className="text-2xl font-bold text-gray-800">Custom</p>
                ) : (
                  <p className="text-2xl font-bold text-primary">
                    {formatCurrency(pkg.price)}
                    <span className="text-sm font-normal text-gray-500">
                      /bulan
                    </span>
                  </p>
                )}
              </div>

              <ul className="space-y-2">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check
                      size={14}
                      className={isSelected ? "text-primary" : "text-gray-400"}
                    />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      {/* Custom Investment Input */}
      {formData.selectedPackage === "custom" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="max-w-md mx-auto"
        >
          <label className="label">Masukkan Budget Bulanan</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              Rp
            </span>
            <input
              type="number"
              value={formData.customInvestment}
              onChange={(e) =>
                updateFormData({
                  customInvestment: parseInt(e.target.value) || 0,
                })
              }
              className="input-field pl-12"
              min={0}
              step={500000}
              placeholder="5000000"
            />
          </div>
        </motion.div>
      )}

      {/* Selected Package Summary */}
      <motion.div
        key={formData.selectedPackage}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border border-purple-100 text-center"
      >
        <p className="text-sm text-gray-600">Total Investasi ({formData.timeframe} bulan)</p>
        <p className="text-3xl font-bold text-purple-600">
          {formatCurrency(
            formData.selectedPackage === "custom"
              ? formData.customInvestment * formData.timeframe
              : (SEO_PACKAGES.find((p) => p.id === formData.selectedPackage)
                  ?.price || 0) * formData.timeframe
          )}
        </p>
      </motion.div>
    </motion.div>
  );
}
