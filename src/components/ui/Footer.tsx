"use client";

import { motion } from "framer-motion";
import { CREATIVISM_URL } from "@/lib/constants";
import { Heart, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-gray-900 text-white py-8 mt-auto"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold text-white">
              ROI Calculator by{" "}
              <a
                href={CREATIVISM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-300 hover:text-primary-200 transition-colors"
              >
                Creativism Digital Marketing
              </a>
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Jagonya Digital Marketing
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={CREATIVISM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm"
            >
              Kunjungi Website
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <p className="text-gray-500 text-sm flex items-center justify-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-current" />{" "}
            by Creativism Team
          </p>
          <p className="text-gray-600 text-xs mt-2">
            &copy; {new Date().getFullYear()} Creativism. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
