"use client";

import { motion } from "framer-motion";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { FormData, ROIResults } from "@/lib/types";
import { generateChartData, formatCurrency } from "@/lib/utils";
import { TrendingUp } from "lucide-react";

interface RevenueChartProps {
  results: ROIResults;
  formData: FormData;
}

export default function RevenueChart({
  results,
  formData,
}: RevenueChartProps) {
  const chartData = generateChartData(formData, results);

  interface TooltipPayloadItem {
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
          <p className="text-xs text-gray-500">
            Revenue Saat Ini:{" "}
            <span className="font-medium text-gray-700">
              {formatCurrency(payload[0].value)}
            </span>
          </p>
          <p className="text-xs text-primary">
            Proyeksi:{" "}
            <span className="font-medium">
              {formatCurrency(payload[1].value)}
            </span>
          </p>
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
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="font-bold text-gray-800">Proyeksi Revenue Over Time</h3>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2982BA" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2982BA" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9CA3AF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#9CA3AF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) =>
                `${(value / 1000000).toFixed(0)}jt`
              }
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
            />
            <Area
              type="monotone"
              dataKey="current"
              stroke="#9CA3AF"
              strokeWidth={2}
              fill="url(#colorCurrent)"
              name="Revenue Saat Ini"
            />
            <Area
              type="monotone"
              dataKey="projected"
              stroke="#2982BA"
              strokeWidth={2}
              fill="url(#colorProjected)"
              name="Proyeksi Revenue"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-gray-400 mt-4 text-center">
        Grafik menunjukkan proyeksi pertumbuhan revenue dengan SEO selama{" "}
        {formData.timeframe} bulan
      </p>
    </motion.div>
  );
}
