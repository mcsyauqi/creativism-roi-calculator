"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Calculator, Loader2 } from "lucide-react";
import { FormData, ROIResults } from "@/lib/types";
import { DEFAULT_FORM_DATA } from "@/lib/constants";
import { calculateROI, isValidEmail } from "@/lib/utils";
import StepIndicator from "../ui/StepIndicator";
import StepTraffic from "./StepTraffic";
import StepConversion from "./StepConversion";
import StepGrowth from "./StepGrowth";
import StepInvestment from "./StepInvestment";
import StepContact from "./StepContact";

interface ROICalculatorFormProps {
  onCalculate: (results: ROIResults, formData: FormData) => void;
}

const STEP_LABELS = ["Traffic", "Konversi", "Target", "Investasi", "Kontak"];
const TOTAL_STEPS = 5;

export default function ROICalculatorForm({
  onCalculate,
}: ROICalculatorFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFormData = (data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 1:
        return formData.currentTraffic > 0;
      case 2:
        return formData.conversionRate > 0 && formData.averageOrderValue > 0;
      case 3:
        return formData.targetGrowth > 0;
      case 4:
        return (
          formData.selectedPackage !== "custom" ||
          formData.customInvestment > 0
        );
      case 5:
        return isValidEmail(formData.email);
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS && canProceed()) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!canProceed()) return;

    setIsSubmitting(true);

    try {
      // Calculate ROI
      const results = calculateROI(formData);

      // Send to Zapier webhook
      await fetch("/api/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formData,
          results,
        }),
      });

      // Callback to show results
      onCalculate(results, formData);
    } catch (error) {
      console.error("Error submitting form:", error);
      // Still show results even if webhook fails
      const results = calculateROI(formData);
      onCalculate(results, formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepTraffic formData={formData} updateFormData={updateFormData} />
        );
      case 2:
        return (
          <StepConversion formData={formData} updateFormData={updateFormData} />
        );
      case 3:
        return (
          <StepGrowth formData={formData} updateFormData={updateFormData} />
        );
      case 4:
        return (
          <StepInvestment formData={formData} updateFormData={updateFormData} />
        );
      case 5:
        return (
          <StepContact formData={formData} updateFormData={updateFormData} />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Step Indicator */}
      <StepIndicator
        currentStep={currentStep}
        totalSteps={TOTAL_STEPS}
        labels={STEP_LABELS}
      />

      {/* Form Content */}
      <motion.div
        className="card min-h-[450px] flex flex-col"
        layout
      >
        <AnimatePresence mode="wait">
          <div key={currentStep} className="flex-1">
            {renderStep()}
          </div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
          <motion.button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
              currentStep === 1
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            whileHover={currentStep !== 1 ? { x: -5 } : {}}
            whileTap={currentStep !== 1 ? { scale: 0.95 } : {}}
          >
            <ChevronLeft size={20} />
            Kembali
          </motion.button>

          {currentStep < TOTAL_STEPS ? (
            <motion.button
              type="button"
              onClick={handleNext}
              disabled={!canProceed()}
              className="btn-primary flex items-center gap-2"
              whileHover={canProceed() ? { x: 5 } : {}}
              whileTap={canProceed() ? { scale: 0.95 } : {}}
            >
              Lanjutkan
              <ChevronRight size={20} />
            </motion.button>
          ) : (
            <motion.button
              type="button"
              onClick={handleSubmit}
              disabled={!canProceed() || isSubmitting}
              className="btn-gold flex items-center gap-2"
              whileHover={canProceed() && !isSubmitting ? { scale: 1.02 } : {}}
              whileTap={canProceed() && !isSubmitting ? { scale: 0.98 } : {}}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Menghitung...
                </>
              ) : (
                <>
                  <Calculator size={20} />
                  Hitung ROI
                </>
              )}
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Progress Text */}
      <p className="text-center text-sm text-gray-400 mt-4">
        Langkah {currentStep} dari {TOTAL_STEPS}
      </p>
    </div>
  );
}
