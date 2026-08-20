"use client";

import { BadgeDollarSign } from "lucide-react";
import { usePrediction } from "@/hooks/usePrediction";

export default function RecommendationCard() {
  const { prediction, loading } = usePrediction();

  if (loading) {
    return (
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 animate-pulse">
        Loading...
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="bg-red-900/20 rounded-2xl p-6 border border-red-500">
        Failed to load recommendation
      </div>
    );
  }

  const color =
    prediction.recommendation === "BUY"
      ? "text-green-400"
      : prediction.recommendation === "SELL"
      ? "text-red-400"
      : "text-yellow-400";

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400">Recommendation</p>

          <h1 className={`text-5xl font-bold mt-2 ${color}`}>
            {prediction.recommendation}
          </h1>

          <p className="text-slate-500 mt-2">
            AI Trading Signal
          </p>
        </div>

        <BadgeDollarSign size={40} className={color} />
      </div>
    </div>
  );
}