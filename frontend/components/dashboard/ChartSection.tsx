"use client";

import { LineChart } from "lucide-react";
import StockChart from "@/components/charts/StockChart";

export default function ChartSection() {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Stock Price Analysis
          </h2>

          <p className="text-slate-400">
            Historical Price + AI Prediction
          </p>
        </div>

        <LineChart className="text-blue-500" size={28} />
      </div>

      <div className="bg-slate-950 rounded-xl p-2">
        <StockChart />
      </div>
    </div>
  );
}