"use client";

import { TrendingUp } from "lucide-react";

export default function PriceCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-800 hover:border-blue-500 transition-all duration-300">
      <div className="flex items-center justify-between">
        <h2 className="text-slate-400 text-sm font-medium">
          Current Price
        </h2>

        <TrendingUp className="text-green-400" size={24} />
      </div>

      <h1 className="text-white text-4xl font-bold mt-4">
        ₹2,875.20
      </h1>

      <p className="text-green-400 mt-2 font-semibold">
        ▲ +1.52% Today
      </p>
    </div>
  );
}