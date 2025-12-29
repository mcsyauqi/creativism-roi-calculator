"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LOGO_URL, CREATIVISM_URL } from "@/lib/constants";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white shadow-sm sticky top-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a
          href={CREATIVISM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <Image
            src={LOGO_URL}
            alt="Creativism Logo"
            width={150}
            height={40}
            className="h-10 w-auto"
            priority
          />
        </a>
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
          <span className="font-medium text-primary">ROI Calculator</span>
          <span className="text-gray-400">|</span>
          <span>Jagonya Digital Marketing</span>
        </div>
      </div>
    </motion.header>
  );
}
