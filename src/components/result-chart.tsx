"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { InsuranceCompany } from "@/lib/insurance-data";
import { formatWon } from "@/lib/utils";

type ResultChartProps = {
  data: InsuranceCompany[];
};

export function ResultChart({ data }: ResultChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E8EB" />
          <XAxis dataKey="company" tick={{ fill: "#8B95A1", fontSize: 12, fontWeight: 700 }} tickLine={false} axisLine={false} />
          <YAxis tickFormatter={(value) => `${Number(value) / 10000}만`} tick={{ fill: "#8B95A1", fontSize: 12, fontWeight: 700 }} tickLine={false} axisLine={false} />
          <Tooltip formatter={(value) => [`${formatWon(Number(value))}원`, "월 보험료"]} />
          <Bar dataKey="monthlyPremium" radius={[14, 14, 0, 0]} fill="#3182F6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
