"use client";

import { motion } from "framer-motion";
import { FormData, ROIResults } from "@/lib/types";
import SummaryCards from "./SummaryCards";
import RevenueChart from "./RevenueChart";
import ComparisonTable from "./ComparisonTable";
import ROIHighlight from "./ROIHighlight";
import CTASection from "./CTASection";
import { RotateCcw } from "lucide-react";

interface ResultsDashboardProps {
  results: ROIResults;
  formData: FormData;
  onReset: () => void;
}

export default function ResultsDashboard({
  results,
  formData,
  onReset,
}: ResultsDashboardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-6xl mx-auto space-y-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          Proyeksi ROI SEO Anda
        </h1>
        <p className="text-gray-600">
          Berdasarkan data yang Anda masukkan, berikut adalah potensi ROI
          investasi SEO Anda
        </p>
      </motion.div>

      {/* Summary Cards */}
      <SummaryCards results={results} />

      {/* ROI Highlight Box */}
      <ROIHighlight results={results} />

      {/* Charts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid lg:grid-cols-2 gap-6"
      >
        <RevenueChart results={results} formData={formData} />
        <ComparisonTable results={results} />
      </motion.div>

      {/* CTA Section */}
      <CTASection results={results} formData={formData} />

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gray-50 rounded-lg p-4 border border-gray-100"
      >
        <p className="text-xs text-gray-500 text-center">
          *Proyeksi ini berdasarkan asumsi pertumbuhan traffic yang konsisten.
          Hasil aktual dapat bervariasi tergantung berbagai faktor seperti
          industri, kompetisi, kualitas konten, dan faktor eksternal lainnya.
          Estimasi ini bertujuan sebagai panduan untuk pengambilan keputusan.
        </p>
      </motion.div>

      {/* Reset Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center"
      >
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors"
        >
          <RotateCcw size={18} />
          Hitung Ulang dengan Data Baru
        </button>
      </motion.div>
    </motion.div>
  );
}
