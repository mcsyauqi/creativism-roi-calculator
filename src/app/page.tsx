"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, TrendingUp, Target, Sparkles } from "lucide-react";
import { FormData, ROIResults } from "@/lib/types";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import ROICalculatorForm from "@/components/form/ROICalculatorForm";
import ResultsDashboard from "@/components/results/ResultsDashboard";

export default function Home() {
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<ROIResults | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const handleCalculate = (calculatedResults: ROIResults, data: FormData) => {
    setResults(calculatedResults);
    setFormData(data);
    setShowResults(true);
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setShowResults(false);
    setResults(null);
    setFormData(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-8 md:py-12"
            >
              {/* Hero Section */}
              <section className="max-w-4xl mx-auto px-4 text-center mb-8 md:mb-12">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 bg-primary-50 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4"
                >
                  <Sparkles size={16} />
                  Gratis & Tanpa Registrasi
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-3xl md:text-5xl font-bold text-gray-800 mb-4"
                >
                  Hitung{" "}
                  <span className="text-primary">Potensi ROI</span> Investasi
                  SEO Anda
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-gray-600 max-w-2xl mx-auto mb-8"
                >
                  Lihat proyeksi keuntungan dari investasi SEO berdasarkan data
                  bisnis Anda. Ambil keputusan yang tepat untuk pertumbuhan bisnis.
                </motion.p>

                {/* Feature Pills */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap justify-center gap-3 mb-8"
                >
                  {[
                    { icon: Calculator, text: "Kalkulasi Akurat" },
                    { icon: TrendingUp, text: "Proyeksi Realistis" },
                    { icon: Target, text: "Data-Driven" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100"
                    >
                      <item.icon size={16} className="text-primary" />
                      <span className="text-sm text-gray-700">{item.text}</span>
                    </div>
                  ))}
                </motion.div>
              </section>

              {/* Calculator Form */}
              <section className="px-4">
                <ROICalculatorForm onCalculate={handleCalculate} />
              </section>

              {/* Trust Section */}
              <section className="max-w-4xl mx-auto px-4 mt-12 md:mt-16">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100"
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
                    Mengapa Menghitung ROI SEO Penting?
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {[
                      {
                        title: "Keputusan Berbasis Data",
                        desc: "Dapatkan angka konkret untuk mendukung keputusan investasi marketing Anda.",
                      },
                      {
                        title: "Ekspektasi Realistis",
                        desc: "Pahami proyeksi pertumbuhan yang masuk akal berdasarkan data industri.",
                      },
                      {
                        title: "Budget Planning",
                        desc: "Alokasikan budget marketing dengan lebih tepat dan terukur.",
                      },
                    ].map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-primary font-bold">
                            {index + 1}
                          </span>
                        </div>
                        <h4 className="font-semibold text-gray-800 mb-2">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-8 md:py-12 px-4"
            >
              {results && formData && (
                <ResultsDashboard
                  results={results}
                  formData={formData}
                  onReset={handleReset}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
