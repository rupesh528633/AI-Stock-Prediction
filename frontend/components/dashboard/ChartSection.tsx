"use client";

import { LineChart } from "lucide-react";
import StockChart from "@/components/charts/StockChart";

export default function ChartSection() {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg">
      {/* Header */}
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

      {/* Timeframe Buttons */}
      <div className="flex gap-3 mb-6">
        {["1D", "1W", "1M", "6M", "1Y", "5Y"].map((item) => (
          <button
            key={item}
            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white transition"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-slate-950 rounded-xl p-4">
        <StockChart />
      </div>
    </div>
  );
}