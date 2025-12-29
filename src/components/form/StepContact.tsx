"use client";

import { motion } from "framer-motion";
import { Mail, User, Building2, Phone, Lock } from "lucide-react";
import { FormData } from "@/lib/types";
import { isValidEmail, isValidPhone } from "@/lib/utils";

interface StepContactProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

export default function StepContact({
  formData,
  updateFormData,
}: StepContactProps) {
  const emailError =
    formData.email && !isValidEmail(formData.email)
      ? "Format email tidak valid"
      : "";
  const phoneError =
    formData.whatsapp && !isValidPhone(formData.whatsapp)
      ? "Format nomor tidak valid (contoh: 08123456789)"
      : "";

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <Mail className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Informasi Kontak</h2>
        <p className="text-gray-600 mt-2">
          Masukkan email untuk menerima hasil proyeksi ROI Anda
        </p>
      </div>

      <div className="space-y-5 max-w-md mx-auto">
        {/* Email - Required */}
        <div>
          <label className="label flex items-center gap-2">
            <Mail size={16} className="text-blue-600" />
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => updateFormData({ email: e.target.value })}
            className={`input-field ${
              emailError ? "border-red-300 focus:ring-red-500" : ""
            }`}
            placeholder="nama@perusahaan.com"
            required
          />
          {emailError && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-xs mt-1"
            >
              {emailError}
            </motion.p>
          )}
        </div>

        {/* Name - Optional */}
        <div>
          <label className="label flex items-center gap-2">
            <User size={16} className="text-gray-400" />
            Nama <span className="text-gray-400 text-xs">(opsional)</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => updateFormData({ name: e.target.value })}
            className="input-field"
            placeholder="Nama lengkap Anda"
          />
        </div>

        {/* Company - Optional */}
        <div>
          <label className="label flex items-center gap-2">
            <Building2 size={16} className="text-gray-400" />
            Nama Perusahaan{" "}
            <span className="text-gray-400 text-xs">(opsional)</span>
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => updateFormData({ company: e.target.value })}
            className="input-field"
            placeholder="PT Contoh Indonesia"
          />
        </div>

        {/* WhatsApp - Optional */}
        <div>
          <label className="label flex items-center gap-2">
            <Phone size={16} className="text-gray-400" />
            No. WhatsApp{" "}
            <span className="text-gray-400 text-xs">(opsional)</span>
          </label>
          <input
            type="tel"
            value={formData.whatsapp}
            onChange={(e) => updateFormData({ whatsapp: e.target.value })}
            className={`input-field ${
              phoneError ? "border-red-300 focus:ring-red-500" : ""
            }`}
            placeholder="08123456789"
          />
          {phoneError && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-xs mt-1"
            >
              {phoneError}
            </motion.p>
          )}
        </div>

        {/* Privacy Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 border border-gray-100"
        >
          <Lock size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-500">
            <p className="font-medium text-gray-600 mb-1">Privasi Anda Terjamin</p>
            <p>
              Data Anda hanya digunakan untuk mengirim hasil proyeksi ROI dan
              informasi layanan SEO dari Creativism. Kami tidak akan membagikan
              data Anda kepada pihak ketiga.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
