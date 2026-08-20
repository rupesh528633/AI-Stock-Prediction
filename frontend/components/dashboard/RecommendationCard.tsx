"use client";

import { BadgeDollarSign } from "lucide-react";

export default function RecommendationCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-800 hover:border-green-500 transition-all duration-300">
      <div className="flex items-center justify-between">
        <h2 className="text-slate-400 text-sm">
          Recommendation
        </h2>

        <BadgeDollarSign className="text-green-400" />
      </div>

      <h1 className="text-green-400 text-4xl font-bold mt-4">
        BUY
      </h1>

      <p className="text-slate-400 mt-2">
        Based on LSTM Prediction
      </p>
    </div>
  );
}