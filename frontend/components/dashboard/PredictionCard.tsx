"use client";

import { TrendingUp } from "lucide-react";
import { usePrediction } from "@/hooks/usePrediction";

export default function PredictionCard() {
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
        Failed to load prediction
      </div>
    );
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400">AI Prediction</p>

          <h1 className="text-4xl font-bold mt-2 text-cyan-400">
            ₹{prediction.predictedPrice.toFixed(2)}
          </h1>

          <p className="text-slate-500 mt-2">
            Predicted Next Closing Price
          </p>
        </div>

        <TrendingUp size={40} className="text-cyan-400" />
      </div>
    </div>
  );
}