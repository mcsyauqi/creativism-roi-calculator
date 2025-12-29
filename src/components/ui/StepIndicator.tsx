"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  labels: string[];
}

export default function StepIndicator({
  currentStep,
  totalSteps,
  labels,
}: StepIndicatorProps) {
  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      <div className="flex items-center justify-between relative">
        {/* Progress line background */}
        <div className="absolute left-0 top-5 h-0.5 bg-gray-200 w-full -z-10" />
        {/* Progress line filled */}
        <motion.div
          className="absolute left-0 top-5 h-0.5 bg-primary -z-10"
          initial={{ width: 0 }}
          animate={{
            width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%`,
          }}
          transition={{ duration: 0.3 }}
        />

        {labels.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <motion.div
              key={stepNumber}
              className="flex flex-col items-center z-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.div
                className={`step-indicator ${
                  isCompleted
                    ? "step-indicator-completed"
                    : isActive
                    ? "step-indicator-active"
                    : "step-indicator-inactive"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {isCompleted ? (
                  <Check size={18} />
                ) : (
                  <span>{stepNumber}</span>
                )}
              </motion.div>
              <span
                className={`text-xs mt-2 text-center max-w-[80px] ${
                  isActive
                    ? "text-primary font-medium"
                    : isCompleted
                    ? "text-green-600"
                    : "text-gray-400"
                }`}
              >
                {label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
