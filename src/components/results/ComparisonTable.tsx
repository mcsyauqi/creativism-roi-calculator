"use client";

import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { ROIResults } from "@/lib/types";
import { generateComparisonData, formatNumber } from "@/lib/utils";
import { Table } from "lucide-react";

interface ComparisonTableProps {
  results: ROIResults;
}

export default function ComparisonTable({ results }: ComparisonTableProps) {
  const comparisonData = generateComparisonData(results);

  const barChartData = [
    {
      name: "Traffic",
      current: results.currentVisitors,
      projected: results.projectedVisitors,
    },
    {
      name: "Konversi",
      current: results.currentConversions,
      projected: results.projectedConversions,
    },
  ];

  interface TooltipPayloadItem {
    color: string;
    name: string;
    value: number;
  }

  interface TooltipProps {
    active?: boolean;
    payload?: TooltipPayloadItem[];
    label?: string;
  }

  const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
          <p className="text-sm font-medium text-gray-700 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-xs" style={{ color: entry.color }}>
              {entry.name}: <span className="font-medium">{formatNumber(entry.value)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card"
    >
      <div className="flex items-center gap-2 mb-4">
        <Table className="w-5 h-5 text-primary" />
        <h3 className="font-bold text-gray-800">Perbandingan Metrik</h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 text-gray-500 font-medium">
                Metrik
              </th>
              <th className="text-right py-3 px-2 text-gray-500 font-medium">
                Saat Ini
              </th>
              <th className="text-right py-3 px-2 text-gray-500 font-medium">
                Proyeksi
              </th>
              <th className="text-right py-3 px-2 text-gray-500 font-medium">
                Perubahan
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonData.map((row, index) => (
              <motion.tr
                key={row.metric}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="py-3 px-2 font-medium text-gray-700">
                  {row.metric}
                </td>
                <td className="py-3 px-2 text-right text-gray-600">
                  {row.current}
                </td>
                <td className="py-3 px-2 text-right text-primary font-medium">
                  {row.projected}
                </td>
                <td className="py-3 px-2 text-right">
                  <span className="text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full text-xs">
                    {row.change}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mini Bar Chart */}
      <div className="h-[150px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barChartData} layout="vertical" barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10, fill: "#9CA3AF" }} tickFormatter={(v) => formatNumber(v)} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#6B7280" }} width={60} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="current" fill="#E5E7EB" name="Saat Ini" radius={[0, 4, 4, 0]} />
            <Bar dataKey="projected" fill="#2982BA" name="Proyeksi" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
