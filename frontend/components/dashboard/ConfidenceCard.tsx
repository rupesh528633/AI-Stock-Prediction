"use client";

import { ShieldCheck } from "lucide-react";
import { usePrediction } from "@/hooks/usePrediction";

export default function ConfidenceCard() {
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
        Failed to load confidence
      </div>
    );
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400">Confidence</p>

          <h1 className="text-5xl font-bold mt-2 text-green-400">
            {prediction.confidence}%
          </h1>

          <p className="text-slate-500 mt-2">
            AI Model Confidence
          </p>
        </div>

        <ShieldCheck size={40} className="text-green-400" />
      </div>
    </div>
  );
}