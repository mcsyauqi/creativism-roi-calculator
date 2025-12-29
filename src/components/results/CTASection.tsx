"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Download, Share2, Mail, Loader2, Check } from "lucide-react";
import { FormData, ROIResults } from "@/lib/types";
import { generateWhatsAppMessage, formatCurrency } from "@/lib/utils";

interface CTASectionProps {
  results: ROIResults;
  formData: FormData;
}

export default function CTASection({ results, formData }: CTASectionProps) {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [pdfGenerated, setPdfGenerated] = useState(false);

  const whatsappMessage = generateWhatsAppMessage(formData, results);
  const whatsappLink = `https://wa.me/6281234567890?text=${whatsappMessage}`;

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);

    try {
      const response = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formData, results }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `ROI-Proyeksi-SEO-${new Date().toISOString().split("T")[0]}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        setPdfGenerated(true);
        setTimeout(() => setPdfGenerated(false), 3000);
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: "Proyeksi ROI SEO - Creativism",
      text: `Proyeksi ROI SEO saya: ${results.roiMultiple.toFixed(1)}x lipat dengan potensi net profit ${formatCurrency(results.netProfit)} dalam ${results.timeframeMonths} bulan!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // Share was cancelled or failed
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(
        `${shareData.text}\n\nHitung ROI SEO Anda di: ${shareData.url}`
      );
      alert("Link berhasil disalin!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border border-gray-200"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Siap Meningkatkan Revenue Bisnis Anda?
        </h2>
        <p className="text-gray-600">
          Tim Creativism siap membantu Anda mencapai target pertumbuhan bisnis
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {/* WhatsApp CTA */}
        <motion.a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <MessageCircle size={20} />
          Konsultasi Gratis
        </motion.a>

        {/* Download PDF */}
        <motion.button
          onClick={handleDownloadPDF}
          disabled={isGeneratingPDF}
          className="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isGeneratingPDF ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Generating...
            </>
          ) : pdfGenerated ? (
            <>
              <Check size={20} className="text-green-500" />
              Downloaded!
            </>
          ) : (
            <>
              <Download size={20} />
              Download Proyeksi (PDF)
            </>
          )}
        </motion.button>

        {/* Share */}
        <motion.button
          onClick={handleShare}
          className="flex items-center gap-2 px-5 py-3 text-gray-600 hover:text-primary transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Share2 size={20} />
          Bagikan
        </motion.button>
      </div>

      {/* Email subscription note */}
      <div className="mt-6 pt-6 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
          <Mail size={16} />
          Hasil proyeksi juga telah dikirim ke email: <span className="font-medium text-gray-700">{formData.email}</span>
        </p>
      </div>
    </motion.div>
  );
}
